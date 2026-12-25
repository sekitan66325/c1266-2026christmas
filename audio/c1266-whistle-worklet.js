/**
 * Moka Railway C12 66 — 5-Chime Steam Whistle Physical Modeling Core & AudioWorklet
 *
 * v3.1 Direct Ear-Matched Real-Locomotive Model (F6jbPoRi57E A1 / B1 / B2 / C2 / C4):
 *  1. Authentic JNR 5-Chime Chord & Chamber-3 High Cut-Up Balance:
 *     - Low/Mid open voices the unmistakable hollow JNR chord: Ch1 (365 Hz) + Ch2 (467 Hz) + dominant Ch4 (594 Hz)
 *       + gentle Ch5 (704 Hz), while high-cutup Ch3 (562 Hz) stays tucked (-10 dB breathy shadow) so it never clashes!
 *     - Full open glides majestically over ~1.5s air-to-steam purge to [394, 532, 1734(3f), 725, 817] Hz,
 *       with a natural ~0.32s air-entrainment downward pitch sigh ("ヒュゥゥン…") on valve closure.
 *  2. Solid, Singing Cast-Bronze Bells (Zero 30-760 Hz Ring-Mod / Kazoo Gargle!):
 *     - Eliminates harsh fast FM/AM ring-modulation gargle; uses smooth slow convective boiler drift (1-6.5 Hz)
 *       independently per bell + soft round Bickley jet saturation (driveSlope 2.25 -> 4.15) so the bells sing purely.
 *  3. Smooth Pressurized Annular-Slot Steam Jet Air (650 - 3,400 Hz Strouhal Whoosh):
 *     - Surrounds the hollow flute/brass bells with smooth, tactile live-steam rush + initial valve-crack steam puff,
 *       rolling off steeply above 3.5 kHz (zero thin white-noise hiss, zero fixed high-Q synth formants).
 */

const P_ATM = 101325.0;
const P_BOILER_REF_KPA_G = 1270.0;
const BUFFER_SIZE = 2048;
const BUFFER_MASK = BUFFER_SIZE - 1;

const COUPLING_WEIGHTS = [
  [0.00, 0.42, 0.25, 0.18, 0.15],
  [0.40, 0.00, 0.34, 0.16, 0.10],
  [0.24, 0.34, 0.00, 0.28, 0.14],
  [0.16, 0.18, 0.30, 0.00, 0.36],
  [0.14, 0.12, 0.18, 0.36, 0.00],
];

const BELL_SHELL_MODES_HZ = [
  [1980.0, 3120.0],
  [2360.0, 3680.0],
  [2680.0, 4320.0],
  [3040.0, 4950.0],
  [3480.0, 5780.0],
];

function flushDenormal(x) {
  return (!Number.isFinite(x) || (x > -1e-20 && x < 1e-20)) ? 0.0 : x;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep01(x) {
  const t = clamp(x, 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

function readLagrange3(buf, w, delay) {
  const d = clamp(delay, 3.0, BUFFER_MASK - 4.0);
  const dInt = d | 0;
  const frac = d - dInt;
  const y0 = buf[(w - dInt + 1) & BUFFER_MASK];
  const y1 = buf[(w - dInt) & BUFFER_MASK];
  const y2 = buf[(w - dInt - 1) & BUFFER_MASK];
  const y3 = buf[(w - dInt - 2) & BUFFER_MASK];
  const c0 = -frac * (frac - 1.0) * (frac - 2.0) * (1.0 / 6.0);
  const c1 = (frac + 1.0) * (frac - 1.0) * (frac - 2.0) * 0.5;
  const c2 = -(frac + 1.0) * frac * (frac - 2.0) * 0.5;
  const c3 = (frac + 1.0) * frac * (frac - 1.0) * (1.0 / 6.0);
  return c0 * y0 + c1 * y1 + c2 * y2 + c3 * y3;
}

function lpPhaseDelay(a, f, fs) {
  const w = clamp((2.0 * Math.PI * f) / fs, 1e-4, Math.PI * 0.85);
  return Math.atan2(a * Math.sin(w), 1.0 - a * Math.cos(w)) / w;
}

function makeBiquadCoeffs(type, f0, Q, gainDb, fs) {
  const w0 = (2.0 * Math.PI * clamp(f0, 20.0, fs * 0.46)) / fs;
  const cosW = Math.cos(w0);
  const sinW = Math.sin(w0);
  const alpha = sinW / (2.0 * Math.max(0.15, Q));
  const A = Math.pow(10.0, gainDb / 40.0);

  let b0 = 1, b1 = 0, b2 = 0, a0 = 1, a1 = 0, a2 = 0;
  if (type === 'peaking') {
    b0 = 1.0 + alpha * A;
    b1 = -2.0 * cosW;
    b2 = 1.0 - alpha * A;
    a0 = 1.0 + alpha / A;
    a1 = -2.0 * cosW;
    a2 = 1.0 - alpha / A;
  } else if (type === 'highshelf') {
    const twoSqrtAAlpha = 2.0 * Math.sqrt(A) * alpha;
    b0 = A * ((A + 1.0) + (A - 1.0) * cosW + twoSqrtAAlpha);
    b1 = -2.0 * A * ((A - 1.0) + (A + 1.0) * cosW);
    b2 = A * ((A + 1.0) + (A - 1.0) * cosW - twoSqrtAAlpha);
    a0 = (A + 1.0) - (A - 1.0) * cosW + twoSqrtAAlpha;
    a1 = 2.0 * ((A - 1.0) - (A + 1.0) * cosW);
    a2 = (A + 1.0) - (A - 1.0) * cosW - twoSqrtAAlpha;
  } else if (type === 'lowpass') {
    b0 = (1.0 - cosW) * 0.5;
    b1 = 1.0 - cosW;
    b2 = (1.0 - cosW) * 0.5;
    a0 = 1.0 + alpha;
    a1 = -2.0 * cosW;
    a2 = 1.0 - alpha;
  } else if (type === 'highpass') {
    b0 = (1.0 + cosW) * 0.5;
    b1 = -(1.0 + cosW);
    b2 = (1.0 + cosW) * 0.5;
    a0 = 1.0 + alpha;
    a1 = -2.0 * cosW;
    a2 = 1.0 - alpha;
  } else if (type === 'bandpass') {
    b0 = alpha;
    b1 = 0.0;
    b2 = -alpha;
    a0 = 1.0 + alpha;
    a1 = -2.0 * cosW;
    a2 = 1.0 - alpha;
  }
  const invA0 = 1.0 / a0;
  return {
    b0: b0 * invA0,
    b1: b1 * invA0,
    b2: b2 * invA0,
    a1: a1 * invA0,
    a2: a2 * invA0,
  };
}

function smoothJetDeflect(x, asym) {
  const u = x - asym;
  const s1 = u / Math.sqrt(1.0 + u * u * 0.88);
  const s0 = asym / Math.sqrt(1.0 + asym * asym * 0.88);
  return s1 + s0;
}

export function computePoppetCv(x) {
  const u = clamp(x, 0.0, 1.0);
  if (u <= 0.001) return 0.0;
  const pilot = 0.028 * smoothstep01(u / 0.10);
  const midZone = 0.472 * Math.pow(clamp((u - 0.05) / 0.60, 0.0, 1.0), 1.25);
  const fullLift = 0.500 * Math.pow(clamp((u - 0.62) / 0.38, 0.0, 1.0), 1.50);
  return clamp(pilot + midZone + fullLift, 0.0, 1.0);
}

export function defaultChambers() {
  return [
    {
      index: 1,
      fNominal: 358.5,     // ~365 Hz mid-open (F#4) -> 394.0 Hz full steam
      fSteamFull: 394.0,
      overblow3x: false,
      mode2Drive: 0.68,
      pOnset: 0.058,
      pLock: 0.145,
      bendLowCents: -28.0,
      bendHighCents: 14.0,
      y0: 0.09,
      gain: 0.96,
      breathGain: 1.30,
      tauPurgeRise: 0.80,
      tauPurgeCool: 7.50,
      cutupW: 0.046,
      solo: false,
      mute: false,
    },
    {
      index: 2,
      fNominal: 452.0,     // ~467 Hz mid-open (Bb4) -> 532.5 Hz full steam
      fSteamFull: 532.5,
      overblow3x: false,
      mode2Drive: 0.68,
      pOnset: 0.090,
      pLock: 0.195,
      bendLowCents: -34.0,
      bendHighCents: 16.0,
      y0: 0.07,
      gain: 1.12,
      breathGain: 1.22,
      tauPurgeRise: 0.76,
      tauPurgeCool: 7.20,
      cutupW: 0.041,
      solo: false,
      mute: false,
    },
    {
      index: 3,
      fNominal: 556.0,     // High-cutup bell: soft airy shadow at mid-open, blossoms to 1,735 Hz (3f) at full steam!
      fSteamFull: 583.5,
      overblow3x: true,
      mode2Drive: 0.90,
      pOnset: 0.145,
      pLock: 0.278,
      bendLowCents: -36.0,
      bendHighCents: 19.0,
      y0: 0.14,
      gain: 0.76,
      breathGain: 1.26,
      tauPurgeRise: 0.72,
      tauPurgeCool: 6.80,
      cutupW: 0.039,
      solo: false,
      mute: false,
    },
    {
      index: 4,
      fNominal: 580.0,     // Lead mid-open JNR voice (~595 Hz D5 at mid-open -> 725.5 Hz F#5 at full steam!)
      fSteamFull: 725.5,
      overblow3x: false,
      mode2Drive: 0.72,
      pOnset: 0.205,
      pLock: 0.340,
      bendLowCents: -32.0,
      bendHighCents: 18.0,
      y0: 0.14,
      gain: 1.08,
      breathGain: 1.10,
      tauPurgeRise: 0.58,
      tauPurgeCool: 6.50,
      cutupW: 0.036,
      solo: false,
      mute: false,
    },
    {
      index: 5,
      fNominal: 682.0,     // ~704 Hz F5 top mid-open shimmer -> 817.5 Hz G#5 dominant full-steam lead bell!
      fSteamFull: 817.5,
      overblow3x: false,
      mode2Drive: 0.74,
      pOnset: 0.315,
      pLock: 0.485,
      bendLowCents: -36.0,
      bendHighCents: 20.0,
      y0: 0.32,
      gain: 1.12,
      breathGain: 1.05,
      tauPurgeRise: 0.66,
      tauPurgeCool: 6.20,
      cutupW: 0.033,
      solo: false,
      mute: false,
    },
  ];
}

export class WhistleSynthCore {
  constructor(sampleRate = 48000, config = null) {
    this.sampleRate = sampleRate;
    this.oversample = 2;
    this.fsInt = this.sampleRate * this.oversample;
    this.dtInt = 1.0 / this.fsInt;

    this.leverTarget = 0.0;
    this.leverSmooth = 0.0;
    this.boilerPressureKpaG = P_BOILER_REF_KPA_G;
    this.bowlKpaG = 0.0;
    this.prevBowlKpaG = 0.0;
    this.plenumP = P_ATM;
    this.pNorm = 0.0;
    this.jetVelocity = 0.0;
    this.massFlowOut = 0.0;
    this.condensateWet = 0.85;
    this.bowlAcFeedback = 0.0;

    this.plenumTauScale = 1.0;
    this.jetGain = 1.0;
    this.turbulenceGain = 1.0;
    this.sputterGain = 0.42;
    this.couplingCoeff = 0.016;
    this.overblowEnabled = true;

    this.rngState = 0x1266c126;
    this.sputterFast = 0.0;
    this.sputterSlow = 0.0;
    this.boilFast = 0.0;
    this.boilSlow = 0.0;

    this.slotJetLow = { z1: 0, z2: 0, c: null };
    this.slotJetBp1 = { z1: 0, z2: 0, c: null };
    this.slotJetBp2 = { z1: 0, z2: 0, c: null };
    this.slotJetLp = { z1: 0, z2: 0, c: null };
    this.crackPuffEnv = 0.0;

    this.hpSub1 = { z1: 0, z2: 0, c: null };
    this.hpSub2 = { z1: 0, z2: 0, c: null };
    this.bodyBowlLow = { z1: 0, z2: 0, c: null };
    this.bodyBowlMid = { z1: 0, z2: 0, c: null };
    this.radMidPresence = { z1: 0, z2: 0, c: null };
    this.radShelf = { z1: 0, z2: 0, c: null };
    this.bellHornLp1 = { z1: 0, z2: 0, c: null };
    this.bellHornLp2 = { z1: 0, z2: 0, c: null };
    this.aaFilter = { z1: 0, z2: 0, c: null };
    this.mixDcX1 = 0.0;
    this.mixDcY1 = 0.0;

    // Idle sleep state (zero CPU load & zero denormals when valve is closed)
    this.sleeping = true;
    this.quietSamples = 0;
    this.bypass = false;

    this.chambers = [];
    this.prevChamberPressures = new Float64Array(5);

    this.telemetry = {
      lever: 0,
      valveCv: 0,
      plenumKpaG: 0,
      jetVelocity: 0,
      massFlow: 0,
      overblowBlend: 0,
      condensateWet: 0,
      steamReplace: [0, 0, 0, 0, 0],
      chamberOnset: [0, 0, 0, 0, 0],
      chamberRmsDb: [-96, -96, -96, -96, -96],
      chamberFreqs: [358.5, 452.0, 556.0, 580.0, 682.0],
    };

    this._initChambers(defaultChambers());
    this._updateFilterCoefficients();
    if (config) {
      this.applyConfig(config);
    }
  }

  _initChambers(defs) {
    this.chambers = defs.map((d, i) => {
      const fNom = d.fNominal ?? d.fMid ?? 440.0;
      const fFull = d.fSteamFull ?? d.fFull ?? fNom * 1.12;
      return {
        index: i + 1,
        fNominal: fNom,
        fSteamFull: fFull,
        overblow3x: Boolean(d.overblow3x),
        mode2Drive: d.mode2Drive ?? 0.72,
        pOnset: d.pOnset ?? 0.06 + i * 0.06,
        pLock: d.pLock ?? 0.15 + i * 0.08,
        bendLowCents: d.bendLowCents ?? -34.0,
        bendHighCents: d.bendHighCents ?? 18.0,
        y0: d.y0 ?? 0.14,
        gain: d.gain ?? 1.05,
        breathGain: d.breathGain ?? 1.15,
        tauPurgeRise: d.tauPurgeRise ?? 0.74,
        tauPurgeCool: d.tauPurgeCool ?? 6.8,
        cutupW: d.cutupW ?? 0.040,
        solo: Boolean(d.solo),
        mute: Boolean(d.mute),

        fcBoreFixed: i === 2 ? 4100.0 : clamp(fFull * 5.2, 2100.0, 4300.0),

        boreBuf: new Float64Array(BUFFER_SIZE),
        jetBuf: new Float64Array(BUFFER_SIZE),
        wIdx: 0,

        yGas: 0.0,
        yWall: 0.0,
        ySteam: 0.0,
        onsetSmooth: 0.0,
        overblowBlend: 0.0,
        fSmooth: fNom * 0.98,
        tau1Smooth: 80.0,
        tau3Smooth: 27.0,
        rBoreSmooth: 0.84,
        lpState: 0.0,
        dcX1: 0.0,
        dcY1: 0.0,

        radShearLp1: 0.0,
        radShearLp2: 0.0,
        puffMean: 0.0,
        lipEnvSmooth: 0.0,
        prevMouthFlow: 0.0,

        formantZ1: 0.0,
        formantZ2: 0.0,
        formant3Z1: 0.0,
        formant3Z2: 0.0,
        edgeLp: 0.0,
        edgeHp: 0.0,
        hfJetLp: 0.0,
        hfJetHp: 0.0,

        shell1: { z1: 0.0, z2: 0.0, c: null },
        shell2: { z1: 0.0, z2: 0.0, c: null },

        eddyFast: 0.0,
        eddySlow: 0.0,
        boilChFast: 0.0,
        boilChSlow: 0.0,

        rmsAcc: 0.0,
        rmsCount: 0,
        lastOut: 0.0,
        lastFreq: fNom,
      };
    });
  }

  _runBiquad(st, x) {
    const c = st.c;
    const y = c.b0 * x + st.z1;
    st.z1 = flushDenormal(c.b1 * x - c.a1 * y + st.z2);
    st.z2 = flushDenormal(c.b2 * x - c.a2 * y);
    return flushDenormal(y);
  }

  _updateFilterCoefficients() {
    this.fsInt = this.sampleRate * this.oversample;
    this.dtInt = 1.0 / this.fsInt;
    const fs = this.fsInt;
    const dt = this.dtInt;

    // Precomputed dt-invariant 1-pole time constants (IEEE-754 bit-exact, avoids millions of per-sample Math.exp calls)
    this.aLeverOpen = 1.0 - Math.exp(-dt / 0.016);
    this.aLeverClose = 1.0 - Math.exp(-dt / 0.024);
    this.aPuffAtk = 1.0 - Math.exp(-dt / 0.010);
    this.aPuffRel = 1.0 - Math.exp(-dt / 0.095);
    this.aCondCool = 1.0 - Math.exp(-dt / 5.5);
    this.aFreqSmooth = 1.0 - Math.exp(-dt / 0.016);
    this.aTau = 1.0 - Math.exp(-dt / 0.0025);
    this.aOnsetAtk = 1.0 - Math.exp(-dt / 0.022);
    this.aOnsetRel = 1.0 - Math.exp(-dt / 0.052);
    this.aGasCoolFast = 1.0 - Math.exp(-dt / 0.30);
    this.aGasCoolSlow = 1.0 - Math.exp(-dt / 0.80);
    this.aWallRise = 1.0 - Math.exp(-dt / 1.45);
    this.aOverAtk = 1.0 - Math.exp(-dt / 0.160);
    this.aOverRel = 1.0 - Math.exp(-dt / 0.420);
    this.aRAtk = 1.0 - Math.exp(-dt / 0.016);
    this.aRRel = 1.0 - Math.exp(-dt / 0.090);
    this.radFsScale = fs / 96000.0;
    this.negTwoPiOverFs = (-2.0 * Math.PI) / fs;

    this.dcR = Math.exp((-2.0 * Math.PI * 28.0) / fs);
    this.mixDcR = Math.exp((-2.0 * Math.PI * 24.0) / fs);
    this.aPuffDc = 1.0 - Math.exp((-2.0 * Math.PI * 24.0) / fs);
    this.aLipEnv = 1.0 - Math.exp((-2.0 * Math.PI * 1800.0) / fs);

    // Smooth wet-condensate sputter at initial pipe clear (8 - 26 Hz, never audio-rate buzz)
    this.aSputFast = 1.0 - Math.exp((-2.0 * Math.PI * 26.0) / fs);
    this.aSputSlow = 1.0 - Math.exp((-2.0 * Math.PI * 7.0) / fs);
    this.sputScale = Math.sqrt((fs * 3.0) / 42.0);

    // Slow convective boiler-steam drift (0.9 - 5.8 Hz: natural living breath without warble or gargle!)
    this.aEddyFast = 1.0 - Math.exp((-2.0 * Math.PI * 5.8) / fs);
    this.aEddySlow = 1.0 - Math.exp((-2.0 * Math.PI * 0.9) / fs);
    this.eddyScale = Math.sqrt((fs * 3.0) / 10.5);

    // Gentle steam-column pressure flutter (4.5 - 18.0 Hz: non-rough organic steam shimmer)
    this.aBoilChFast = 1.0 - Math.exp((-2.0 * Math.PI * 18.0) / fs);
    this.aBoilChSlow = 1.0 - Math.exp((-2.0 * Math.PI * 4.5) / fs);
    this.boilChScale = Math.sqrt((fs * 3.0) / 30.0);

    this.aEdgeLp = Math.exp((-2.0 * Math.PI * 2850.0) / fs);
    this.aEdgeHp = Math.exp((-2.0 * Math.PI * 820.0) / fs);

    this.aHfJetLp = Math.exp((-2.0 * Math.PI * 5500.0) / fs);
    this.aHfJetHp = Math.exp((-2.0 * Math.PI * 1350.0) / fs);

    // 360-degree annular steam-slot Strouhal jet whoosh (1,150 - 3,300 Hz warm pressurized steam air)
    this.slotJetLow.c = makeBiquadCoeffs('bandpass', 500.0, 0.40, 0.0, fs);
    this.slotJetBp1.c = makeBiquadCoeffs('bandpass', 1180.0, 0.72, 0.0, fs);
    this.slotJetBp2.c = makeBiquadCoeffs('bandpass', 2450.0, 0.82, 0.0, fs);
    this.slotJetLp.c = makeBiquadCoeffs('lowpass', 3850.0, 0.72, 0.0, fs);

    for (let i = 0; i < this.chambers.length; i++) {
      const ch = this.chambers[i];
      const [fS1, fS2] = BELL_SHELL_MODES_HZ[i] || [2400.0, 4200.0];
      ch.shell1.c = makeBiquadCoeffs('bandpass', fS1, 3.0, 0.0, fs);
      ch.shell2.c = makeBiquadCoeffs('bandpass', fS2, 3.4, 0.0, fs);
      ch.lpBoreA = Math.exp((-2.0 * Math.PI * ch.fcBoreFixed) / fs);
      ch.aWallCool = 1.0 - Math.exp(-dt / ch.tauPurgeCool);
    }

    this.hpSub1.c = makeBiquadCoeffs('highpass', 346.0, 0.76, 0.0, fs);
    this.hpSub2.c = makeBiquadCoeffs('highpass', 320.0, 0.73, 0.0, fs);

    this.bodyBowlLow.c = makeBiquadCoeffs('peaking', 404.0, 1.05, 0.6, fs);
    this.bodyBowlMid.c = makeBiquadCoeffs('peaking', 635.0, 1.15, -1.2, fs);

    this.radMidPresence.c = makeBiquadCoeffs('peaking', 1680.0, 0.88, 6.2, fs);
    this.radShelf.c = makeBiquadCoeffs('highshelf', 1620.0, 0.65, 7.2, fs);
    this.bellHornLp1.c = makeBiquadCoeffs('lowpass', 3960.0, 0.71, 0.0, fs);
    this.bellHornLp2.c = makeBiquadCoeffs('lowpass', 6150.0, 0.71, 0.0, fs);

    this.aaFilter.c = makeBiquadCoeffs('lowpass', 0.43 * this.sampleRate, Math.SQRT1_2, 0.0, fs);
  }

  setOversample(os) {
    const next = os === 1 ? 1 : 2;
    if (next !== this.oversample) {
      this.oversample = next;
      this._updateFilterCoefficients();
      this.resetStates();
    }
  }

  resetStates() {
    for (let i = 0; i < this.chambers.length; i++) {
      const ch = this.chambers[i];
      ch.boreBuf.fill(0);
      ch.jetBuf.fill(0);
      ch.wIdx = 0;
      ch.yGas = 0.0;
      ch.yWall = 0.0;
      ch.ySteam = 0.0;
      ch.onsetSmooth = 0.0;
      ch.overblowBlend = 0.0;
      ch.fSmooth = ch.fNominal * 0.98;
      ch.rBoreSmooth = 0.84;
      ch.lpState = 0.0;
      ch.dcX1 = 0.0;
      ch.dcY1 = 0.0;
      ch.radShearLp1 = 0.0;
      ch.radShearLp2 = 0.0;
      ch.puffMean = 0.0;
      ch.lipEnvSmooth = 0.0;
      ch.prevMouthFlow = 0.0;
      ch.formantZ1 = 0.0;
      ch.formantZ2 = 0.0;
      ch.formant3Z1 = 0.0;
      ch.formant3Z2 = 0.0;
      ch.edgeLp = 0.0;
      ch.edgeHp = 0.0;
      ch.hfJetLp = 0.0;
      ch.hfJetHp = 0.0;
      ch.shell1.z1 = 0.0;
      ch.shell1.z2 = 0.0;
      ch.shell2.z1 = 0.0;
      ch.shell2.z2 = 0.0;
      ch.eddyFast = 0.0;
      ch.eddySlow = 0.0;
      ch.boilChFast = 0.0;
      ch.boilChSlow = 0.0;
      ch.rmsAcc = 0.0;
      ch.rmsCount = 0;
      ch.lastOut = 0.0;
      this.prevChamberPressures[i] = 0.0;
    }
    this.bowlKpaG = 0.0;
    this.prevBowlKpaG = 0.0;
    this.plenumP = P_ATM;
    this.pNorm = 0.0;
    this.jetVelocity = 0.0;
    this.condensateWet = 0.85;
    this.bowlAcFeedback = 0.0;
    this.crackPuffEnv = 0.0;
    this.sputterFast = 0.0;
    this.sputterSlow = 0.0;
    this.boilFast = 0.0;
    this.boilSlow = 0.0;
    for (const st of [
      this.slotJetLow,
      this.slotJetBp1,
      this.slotJetBp2,
      this.slotJetLp,
      this.hpSub1,
      this.hpSub2,
      this.bodyBowlLow,
      this.bodyBowlMid,
      this.radMidPresence,
      this.radShelf,
      this.bellHornLp1,
      this.bellHornLp2,
      this.aaFilter,
    ]) {
      st.z1 = 0.0;
      st.z2 = 0.0;
    }
    this.mixDcX1 = 0.0;
    this.mixDcY1 = 0.0;
  }

  applyConfig(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    if (cfg.boilerPressureKpaG !== undefined) {
      this.boilerPressureKpaG = clamp(Number(cfg.boilerPressureKpaG), 500, 1500);
    }
    if (cfg.oversample !== undefined) {
      this.setOversample(Number(cfg.oversample));
    }
    if (cfg.plenumTauScale !== undefined) {
      this.plenumTauScale = clamp(Number(cfg.plenumTauScale), 0.35, 3.5);
    }
    if (cfg.jetGain !== undefined) {
      this.jetGain = clamp(Number(cfg.jetGain), 0.3, 2.0);
    }
    if (cfg.turbulenceGain !== undefined) {
      this.turbulenceGain = clamp(Number(cfg.turbulenceGain), 0.0, 2.5);
    }
    if (cfg.sputterGain !== undefined) {
      this.sputterGain = clamp(Number(cfg.sputterGain), 0.0, 1.5);
    }
    if (cfg.couplingCoeff !== undefined) {
      this.couplingCoeff = clamp(Number(cfg.couplingCoeff), 0.0, 0.06);
    }
    if (cfg.overblowEnabled !== undefined) {
      this.overblowEnabled = Boolean(cfg.overblowEnabled);
    }

    if (Array.isArray(cfg.chambers)) {
      for (let i = 0; i < Math.min(5, cfg.chambers.length); i++) {
        const src = cfg.chambers[i];
        const dst = this.chambers[i];
        if (!src || !dst) continue;
        if (src.fNominal !== undefined || src.fMid !== undefined) {
          dst.fNominal = clamp(Number(src.fNominal ?? src.fMid), 200, 1400);
        }
        if (src.fSteamFull !== undefined || src.fFull !== undefined) {
          dst.fSteamFull = clamp(Number(src.fSteamFull ?? src.fFull), 200, 1600);
          dst.fcBoreFixed = i === 2 ? 4100.0 : clamp(dst.fSteamFull * 5.2, 2100.0, 4300.0);
          dst.lpBoreA = Math.exp((-2.0 * Math.PI * dst.fcBoreFixed) / this.fsInt);
        }
        if (src.overblow3x !== undefined) dst.overblow3x = Boolean(src.overblow3x);
        if (src.mode2Drive !== undefined) dst.mode2Drive = clamp(Number(src.mode2Drive), 0.0, 1.5);
        if (src.pOnset !== undefined) dst.pOnset = clamp(Number(src.pOnset), 0.02, 0.75);
        if (src.pLock !== undefined) dst.pLock = clamp(Number(src.pLock), dst.pOnset + 0.03, 0.92);
        if (src.y0 !== undefined) dst.y0 = clamp(Number(src.y0), -0.45, 0.45);
        if (src.gain !== undefined) dst.gain = clamp(Number(src.gain), 0.0, 2.5);
        if (src.cutupW !== undefined) dst.cutupW = clamp(Number(src.cutupW), 0.018, 0.08);
        if (src.solo !== undefined) dst.solo = Boolean(src.solo);
        if (src.mute !== undefined) dst.mute = Boolean(src.mute);
      }
    }
  }

  setLever(val) {
    this.leverTarget = clamp(Number(val) || 0.0, 0.0, 1.0);
    if (this.leverTarget > 0.0001) {
      this.sleeping = false;
      this.quietSamples = 0;
    }
  }

  _nextRand() {
    let x = this.rngState | 0;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.rngState = x;
    return (x >>> 0) / 2147483648.0 - 1.0;
  }

  _stepPhysicsSample() {
    const dt = this.dtInt;
    const fs = this.fsInt;

    // 1. Mechanical pull-rod linkage & non-linear poppet valve Cv(x)
    const aLever = this.leverTarget > this.leverSmooth ? this.aLeverOpen : this.aLeverClose;
    this.leverSmooth += (this.leverTarget - this.leverSmooth) * aLever;
    const cv = computePoppetCv(this.leverSmooth);

    // 2. 0D Steam Bowl Accumulation & Drain Dynamics P_bowl(t)
    const boilerScale = this.boilerPressureKpaG / P_BOILER_REF_KPA_G;
    const pEqKpaG = this.boilerPressureKpaG * 0.88 * ((1.35 * cv) / (1.0 + 0.35 * cv));
    const isFilling = pEqKpaG > this.bowlKpaG;
    const tauBowl = (isFilling ? (0.048 - 0.018 * cv) : 0.155) * this.plenumTauScale;
    this.prevBowlKpaG = this.bowlKpaG;
    this.bowlKpaG += (pEqKpaG - this.bowlKpaG) * (1.0 - Math.exp(-dt / Math.max(0.008, tauBowl)));
    if (this.bowlKpaG < 1e-4 && this.leverSmooth < 1e-4) this.bowlKpaG = 0.0;

    // Initial valve-crack steam expansion puff ("シュボッ / フフォォー")
    const dpRate = Math.max(0.0, (this.bowlKpaG - this.prevBowlKpaG) / (dt * 9500.0));
    const puffTarget = clamp(dpRate * (0.55 + 0.65 * this.condensateWet), 0.0, 1.35);
    const aPuff = puffTarget > this.crackPuffEnv ? this.aPuffAtk : this.aPuffRel;
    this.crackPuffEnv += (puffTarget - this.crackPuffEnv) * aPuff;

    this.plenumP = P_ATM + this.bowlKpaG * 1000.0;
    const pNormRaw = this.bowlKpaG / (0.88 * P_BOILER_REF_KPA_G);
    const pNormCoupled = Math.max(0.0, pNormRaw * (1.0 + this.bowlAcFeedback));
    this.pNorm = pNormCoupled;

    // Standpipe condensate purge dynamics
    if (pNormRaw > 0.06) {
      const purgeRate = (0.75 + 2.1 * pNormRaw) / 0.28;
      this.condensateWet += (0.0 - this.condensateWet) * (1.0 - Math.exp(-dt * purgeRate));
    } else {
      this.condensateWet += (0.85 - this.condensateWet) * this.aCondCool;
    }

    const white0 = this._nextRand();
    this.sputterFast += (white0 - this.sputterFast) * this.aSputFast;
    this.sputterSlow += (this.sputterFast - this.sputterSlow) * this.aSputSlow;
    const sputterOsc = clamp((this.sputterFast - this.sputterSlow) * this.sputScale, -1.2, 1.2);

    this.boilFast += (white0 - this.boilFast) * this.aEddyFast;
    this.boilSlow += (this.boilFast - this.boilSlow) * this.aEddySlow;
    const bowlBoil = clamp((this.boilFast - this.boilSlow) * this.eddyScale, -1.2, 1.2);

    const sputterActive =
      this.sputterGain *
      this.condensateWet *
      smoothstep01(pNormRaw / 0.07) *
      (1.0 - 0.35 * smoothstep01((pNormRaw - 0.7) / 0.3));
    const sputterMod = 1.0 + 0.14 * sputterActive * sputterOsc;

    this.jetVelocity =
      312.0 *
      Math.pow(clamp(pNormCoupled, 0.0, 1.25), 0.54) *
      (1.0 + 0.004 * bowlBoil * this.turbulenceGain) *
      (1.0 + 0.04 * sputterActive * sputterOsc);
    this.massFlowOut = 0.245 * boilerScale * Math.pow(clamp(pNormRaw, 0.0, 1.25), 0.82);

    // 360-degree annular steam-slot Strouhal whoosh + warm steam-plume roar
    const slotNoiseRaw = this._nextRand();
    const slotPlumeLow = this._runBiquad(this.slotJetLow, slotNoiseRaw);
    const slotWhooshHi = this._runBiquad(
      this.slotJetLp,
      0.74 * this._runBiquad(this.slotJetBp1, slotNoiseRaw) +
        0.54 * this._runBiquad(this.slotJetBp2, slotNoiseRaw)
    );
    const bowlPhaseThrob = clamp(1.0 + this.bowlAcFeedback * 16.0, 0.65, 1.42);
    const pCoupled12 = clamp(pNormCoupled, 0.0, 1.2);
    const pCoupled185 = pCoupled12 > 0.0 ? Math.pow(pCoupled12, 1.85) : 0.0;
    const plumeRoarAmp = 0.016 * (pCoupled12 > 0.0 ? Math.pow(pCoupled12, 0.70) : 0.0) + 0.128 * pCoupled185;
    const whooshHiAmp = 0.012 * (pCoupled12 > 0.0 ? Math.pow(pCoupled12, 0.68) : 0.0) + 0.016 * pCoupled185;
    const annularSteamRush =
      this.turbulenceGain *
      sputterMod *
      bowlPhaseThrob *
      (plumeRoarAmp * slotPlumeLow +
        (whooshHiAmp + 0.038 * this.crackPuffEnv) * slotWhooshHi);

    let anySolo = false;
    for (let i = 0; i < 5; i++) {
      if (this.chambers[i].solo) {
        anySolo = true;
        break;
      }
    }

    // Chamber-invariant bowl scalars hoisted out of the 5-chamber loop (100% IEEE-754 bit-exact)
    const yEq = pNormRaw > 0.20 ? Math.pow(clamp((pNormRaw - 0.20) / 0.72, 0.0, 1.0), 1.20) : 0.0;
    const purgeDenom = 0.36 + 0.78 * Math.min(1.2, pNormRaw);
    const aGasCool = pNormRaw < 0.22 ? this.aGasCoolFast : this.aGasCoolSlow;
    const pClamped = clamp(pNormCoupled, 0.0, 1.15);
    const pClampedPow075 = pClamped > 0.0 ? Math.pow(pClamped, 0.75) : 0.0;
    const turbAmt = this.turbulenceGain;
    const highBendFrac = smoothstep01((pNormCoupled - 0.96) / 0.14);
    const highBloom = smoothstep01((pNormCoupled - 0.50) / 0.42);
    const hb108 = highBloom > 0.0 ? Math.pow(highBloom, 1.08) : 0.0;
    const hb110 = highBloom > 0.0 ? Math.pow(highBloom, 1.10) : 0.0;
    const hb112 = highBloom > 0.0 ? Math.pow(highBloom, 1.12) : 0.0;
    const hb115 = highBloom > 0.0 ? Math.pow(highBloom, 1.15) : 0.0;
    const hb120 = highBloom > 0.0 ? Math.pow(highBloom, 1.20) : 0.0;
    const flowBreathEnv = pNormCoupled > 0.0 ? Math.pow(clamp(pNormCoupled / 0.18, 0.0, 1.50), 0.70) : 0.0;
    const jetSpeedFactor = clamp(1.05 - 0.12 * pClamped, 0.89, 1.11);
    const slopeComp = 1.18 - 0.16 * highBloom;

    // 3. Per-Chamber Coupled Closed-Pipe Waveguides (Pure Singing Cast-Bronze Bells + Steam Column)
    let mix = anySolo ? 0.0 : annularSteamRush;
    let bowlPressureSum = 0.0;

    for (let i = 0; i < 5; i++) {
      const ch = this.chambers[i];
      const w = ch.wIdx;

      const onsetRaw = clamp(
        (pNormCoupled - ch.pOnset) / Math.max(0.03, ch.pLock - ch.pOnset),
        0.0,
        1.0
      );
      const onsetTarget = smoothstep01(onsetRaw);
      const aOnset = onsetTarget > ch.onsetSmooth ? this.aOnsetAtk : this.aOnsetRel;
      ch.onsetSmooth += (onsetTarget - ch.onsetSmooth) * aOnset;
      const onsetEnv = ch.onsetSmooth;

      const grazingInstability = 4.0 * onsetEnv * (1.0 - onsetEnv);

      // Air-to-steam gas displacement (yGas) + cast-bronze wall warming (yWall)
      const isGasPurging = yEq >= ch.yGas;
      const aGas = isGasPurging
        ? 1.0 - Math.exp(-dt / Math.max(0.06, ch.tauPurgeRise / purgeDenom))
        : aGasCool;
      ch.yGas += (yEq - ch.yGas) * aGas;
      ch.yGas = clamp(ch.yGas, 0.0, 1.0);

      const aWall = yEq >= ch.yWall ? this.aWallRise : ch.aWallCool;
      ch.yWall += (yEq - ch.yWall) * aWall;
      ch.yWall = clamp(ch.yWall, 0.0, 1.0);

      ch.ySteam = clamp(0.86 * ch.yGas + 0.14 * ch.yWall, 0.0, 1.0);

      const lowBendFrac =
        1.0 - smoothstep01((pNormCoupled - ch.pOnset) / Math.max(0.15, 0.50 - ch.pOnset));
      const bendCents = ch.bendLowCents * lowBendFrac + ch.bendHighCents * highBendFrac;
      const bendRatio = Math.pow(2.0, bendCents / 1200.0);

      const fBaseThermal = ch.fNominal + (ch.fSteamFull - ch.fNominal) * ch.ySteam;
      const fTarget = fBaseThermal * bendRatio;
      ch.fSmooth += (fTarget - ch.fSmooth) * this.aFreqSmooth;

      // Smooth slow convective boiler-steam drift (ZERO 30-760 Hz kazoo/ring-mod gargle!)
      const chRand = this._nextRand();
      ch.eddyFast += (chRand - ch.eddyFast) * this.aEddyFast;
      ch.eddySlow += (ch.eddyFast - ch.eddySlow) * this.aEddySlow;
      const eddy = clamp((ch.eddyFast - ch.eddySlow) * this.eddyScale, -1.4, 1.4);

      ch.boilChFast += (chRand - ch.boilChFast) * this.aBoilChFast;
      ch.boilChSlow += (ch.boilChFast - ch.boilChSlow) * this.aBoilChSlow;
      const boilCh = clamp((ch.boilChFast - ch.boilChSlow) * this.boilChScale, -1.4, 1.4);

      // Gentle, natural convective pitch breath (+-2.5 to +-5.5 cents slow organic drift per bell — solid singing tone!)
      const fmEddy = (0.0014 + 0.0016 * pClamped + 0.0028 * grazingInstability) * turbAmt;
      const fmBoil = (0.0005 + 0.0009 * pClamped) * turbAmt;
      const fMod = clamp(
        ch.fSmooth * (1.0 + eddy * fmEddy + boilCh * fmBoil),
        160.0,
        1600.0
      );

      const isOverblow = ch.overblow3x && this.overblowEnabled;
      const overTarget = isOverblow
        ? smoothstep01((pNormCoupled - 0.66) / 0.20) * smoothstep01((ch.ySteam - 0.32) / 0.38)
        : 0.0;
      const aOver = overTarget > ch.overblowBlend ? this.aOverAtk : this.aOverRel;
      ch.overblowBlend += (overTarget - ch.overblowBlend) * aOver;

      // Smooth convective pressure-gust breathing on Ch3 3f (never rough audio-rate gargle!)
      const overblowGust =
        ch.overblowBlend *
        clamp(0.88 + turbAmt * (0.22 * eddy + 0.14 * boilCh), 0.52, 1.22);

      const lpA = ch.lpBoreA;
      const fPhaseRef = fMod * (1.0 + 1.984 * ch.overblowBlend);
      const phaseDel = lpPhaseDelay(lpA, fPhaseRef, fs);
      const dBore = fs / (2.0 * fMod) - phaseDel;

      const rTarget = 0.844 + 0.072 * onsetEnv;
      const aR = rTarget > ch.rBoreSmooth ? this.aRAtk : this.aRRel;
      ch.rBoreSmooth += (rTarget - ch.rBoreSmooth) * aR;

      const boreDelayed = readLagrange3(ch.boreBuf, w, dBore);
      ch.lpState = flushDenormal((1.0 - lpA) * boreDelayed + lpA * ch.lpState);
      const pReflected = -ch.rBoreSmooth * ch.lpState;

      const uMouth = boreDelayed - ch.lpState * 0.65;
      ch.jetBuf[w & BUFFER_MASK] = ch.lpState;

      const halfT1 = fs / (2.0 * fMod);
      const halfT3 = fs / (2.0 * fMod * 2.984);
      const transitJitter1 = 1.0 + turbAmt * (0.025 * grazingInstability * eddy + 0.008 * pClamped * boilCh);
      const transitJitter3 = 1.0 + turbAmt * (0.016 * eddy + 0.012 * pClamped * boilCh);

      const tau1Target = clamp(halfT1 * jetSpeedFactor * transitJitter1, halfT1 * 0.82, halfT1 * 1.20);
      const tau3Target = clamp(halfT3 * (0.98 + 0.02 * jetSpeedFactor) * transitJitter3, halfT3 * 0.80, halfT3 * 1.22);

      ch.tau1Smooth += (tau1Target - ch.tau1Smooth) * this.aTau;
      ch.tau3Smooth += (tau3Target - ch.tau3Smooth) * this.aTau;

      const vJet1 = readLagrange3(ch.jetBuf, w, ch.tau1Smooth);
      const vJet3a = readLagrange3(ch.jetBuf, w, ch.tau3Smooth);
      const vJet3b = readLagrange3(ch.jetBuf, w, ch.tau3Smooth * 2.0);
      const vMode2 = (vJet3a - ch.lpState - vJet3b) * 0.62;

      // Smooth pipe-cavity steam breath (resonating through each bell's acoustic pipe)
      ch.edgeLp = flushDenormal(this.aEdgeLp * ch.edgeLp + (1.0 - this.aEdgeLp) * chRand);
      ch.edgeHp = flushDenormal(this.aEdgeHp * ch.edgeHp + (1.0 - this.aEdgeHp) * ch.edgeLp);
      const edgeTurb = ch.edgeLp - ch.edgeHp;

      const wForm1 = (2.0 * Math.PI * clamp(fMod, 200.0, 1800.0)) / fs;
      const rForm1 = 1.0 - wForm1 / 6.5;
      const form1Out =
        (1.0 - rForm1) * edgeTurb +
        2.0 * rForm1 * Math.cos(wForm1) * ch.formantZ1 -
        rForm1 * rForm1 * ch.formantZ2;
      ch.formantZ2 = flushDenormal(ch.formantZ1);
      ch.formantZ1 = flushDenormal(form1Out);

      const wForm3 = (2.0 * Math.PI * clamp(fMod * 2.98, 600.0, 4600.0)) / fs;
      const rForm3 = 1.0 - wForm3 / 4.0;
      const form3Out =
        (1.0 - rForm3) * edgeTurb +
        2.0 * rForm3 * Math.cos(wForm3) * ch.formant3Z1 -
        rForm3 * rForm3 * ch.formant3Z2;
      ch.formant3Z2 = flushDenormal(ch.formant3Z1);
      ch.formant3Z1 = flushDenormal(form3Out);

      const pipeFormantBreath = (0.88 * ch.formantZ1 + 0.26 * ch.formant3Z1) * ch.breathGain;

      const unlockedFraction = Math.max(0.04, 1.0 - 0.68 * onsetEnv - 0.28 * highBloom) + 0.62 * grazingInstability;
      const phaseGate = clamp(
        0.26 + 1.45 * Math.max(0.0, ch.lpState * 2.5) + 0.75 * Math.abs(uMouth * 2.0),
        0.20,
        2.15
      );

      const syncSteamTurb =
        turbAmt *
        sputterMod *
        (0.082 * flowBreathEnv * unlockedFraction * pipeFormantBreath +
          0.017 *
            onsetEnv *
            (0.42 + 0.45 * pClamped) *
            (1.0 - 0.48 * highBloom) *
            phaseGate *
            (0.65 * pipeFormantBreath + 0.35 * edgeTurb));

      let coupled = 0.0;
      if (this.couplingCoeff > 0.0) {
        const wRow = COUPLING_WEIGHTS[i];
        for (let j = 0; j < 5; j++) {
          if (j !== i) coupled += wRow[j] * this.prevChamberPressures[j];
        }
        coupled *= this.couplingCoeff;
      }

      // Gentle convective shimmer on 2nd closed-pipe mode (smooth 1-18 Hz steam breath, ZERO fast gargle!)
      const mode2Flutter = clamp(
        1.0 + turbAmt * (0.16 * eddy + 0.14 * boilCh),
        0.68,
        1.34
      );
      const mode2Weight = ch.mode2Drive * hb115 * mode2Flutter;
      const fundKeep = 1.0 - 0.91 * ch.overblowBlend;
      const vCombined =
        vJet1 * fundKeep +
        vMode2 * (overblowGust * 1.45 + mode2Weight * (1.0 - 0.78 * ch.overblowBlend));

      // Round, hollow flute saturation at low/mid open (2.35) -> solid, singing brass saturation at full open (4.35)
      const driveSlope = 2.35 + 2.00 * hb110 + 0.40 * overblowGust;
      const y0Jitter =
        ch.y0 * (0.08 + 0.92 * highBloom) +
        turbAmt * (0.018 * grazingInstability * eddy + 0.015 * pClamped * boilCh);
      const eta = driveSlope * (vCombined + coupled * 1.35) + syncSteamTurb * 1.25;

      const jetSwitch = smoothJetDeflect(eta, y0Jitter);

      const flutterAm =
        1.0 +
        turbAmt *
          ((0.18 * grazingInstability + 0.028 * pClamped) * eddy +
            0.024 * pClamped * boilCh);

      const jetAmp =
        0.064 *
        slopeComp *
        this.jetGain *
        onsetEnv *
        flutterAm *
        sputterMod *
        (0.98 + 0.26 * pClampedPow075);

      const jetDrive = jetAmp * jetSwitch + syncSteamTurb;

      const boreIn = pReflected + jetDrive;
      const dcOut = boreIn - ch.dcX1 + this.dcR * ch.dcY1;
      ch.dcX1 = flushDenormal(boreIn);
      ch.dcY1 = flushDenormal(dcOut);

      // Clean, non-gargling exterior lip puff & closed-pipe Mode-2 (3f) radiation
      const puffShimmer = 1.0 + turbAmt * (0.14 * eddy + 0.12 * boilCh);
      const waveJit = (ch.lpState * 2.0 + jetDrive * 2.3) * puffShimmer;
      const softPuffRaw = 0.5 * (waveJit + Math.sqrt(waveJit * waveJit + 0.24));
      ch.puffMean += (softPuffRaw - ch.puffMean) * this.aPuffDc;
      const softPuffAc = (softPuffRaw - ch.puffMean) * (0.03 + 0.88 * hb115);
      const puffWeight = i === 4 ? 0.56 : i === 3 ? 0.34 : 0.24;

      const m2RadGain = i === 0 ? 1.48 : i === 1 ? 1.52 : i === 3 ? 0.56 : 0.24;
      const mode2MouthRad =
        -vMode2 * (m2RadGain * hb108 * mode2Flutter) * (1.0 - 0.72 * ch.overblowBlend);

      const mouthFlowRaw =
        0.96 * ch.lpState +
        jetDrive * (1.02 + 0.68 * highBloom) +
        softPuffAc * puffWeight +
        mode2MouthRad;

      const fReport = fMod * (1.0 + 1.984 * ch.overblowBlend);
      const fcShear = clamp(
        fReport * (1.28 + 3.25 * hb112),
        460.0,
        4350.0
      );
      const aShear = Math.exp(this.negTwoPiOverFs * fcShear);
      ch.radShearLp1 = flushDenormal(aShear * ch.radShearLp1 + (1.0 - aShear) * mouthFlowRaw);
      ch.radShearLp2 = flushDenormal(aShear * ch.radShearLp2 + (1.0 - aShear) * ch.radShearLp1);
      const mouthFlow = ch.radShearLp2;

      const radNorm = (520.0 / Math.max(360.0, fReport)) * this.radFsScale;
      const mouthRad = (mouthFlow - ch.prevMouthFlow) * radNorm;
      ch.prevMouthFlow = flushDenormal(mouthFlow);

      // Phase-gated high-frequency steam-lip turbulence through damped cast-bronze shell modes
      const lipImpactRaw = Math.max(0.0, softPuffRaw) + 0.65 * Math.abs(uMouth * 2.4);
      ch.lipEnvSmooth += (lipImpactRaw - ch.lipEnvSmooth) * this.aLipEnv;
      const lipVortexGate = clamp(0.22 + 2.35 * ch.lipEnvSmooth, 0.18, 2.80);

      const hfRand = this._nextRand();
      ch.hfJetLp = flushDenormal(this.aHfJetLp * ch.hfJetLp + (1.0 - this.aHfJetLp) * hfRand);
      ch.hfJetHp = flushDenormal(this.aHfJetHp * ch.hfJetHp + (1.0 - this.aHfJetHp) * ch.hfJetLp);
      const hfJetBand = ch.hfJetLp - ch.hfJetHp;

      const gatedHfSteam = hfJetBand * lipVortexGate;
      const shellRes =
        0.78 * this._runBiquad(ch.shell1, gatedHfSteam) +
        0.54 * this._runBiquad(ch.shell2, gatedHfSteam) +
        0.34 * gatedHfSteam;

      const brassSteamBrilliance =
        (0.35 + 0.65 * turbAmt) *
        sputterMod *
        onsetEnv *
        (0.004 + 0.185 * hb120) *
        shellRes;

      const breathPhaseMod = 0.40 + 0.60 * clamp(phaseGate * 0.60, 0.0, 1.45);
      const mouthSteamBreath =
        turbAmt *
        sputterMod *
        (flowBreathEnv + 0.55 * this.crackPuffEnv) *
        (0.130 * unlockedFraction + 0.055 * onsetEnv * (1.0 - 0.55 * highBloom)) *
        breathPhaseMod *
        (0.68 * pipeFormantBreath + 0.32 * edgeTurb);

      // Authentic C12 66 chamber balance:
      //  - At low/mid open: Ch4 (595 Hz, 1.32) leads over Ch1/Ch2 (1.02), while high-cutup Ch3 (0.34) stays soft & breathy!
      //  - At full open: Ch2 (532 Hz), Ch4 (725 Hz), Ch5 (818 Hz, 1.28), and Ch3 3f (1,735 Hz, 1.48) form the roaring brass chord!
      const pressureBalance =
        i === 0
          ? 1.02 - 0.12 * highBloom
          : i === 1
            ? 1.04 + 0.08 * highBloom
            : i === 2
              ? 0.34 + 1.16 * ch.overblowBlend
              : i === 3
                ? 1.32 - 0.32 * highBloom
                : 0.78 + 0.50 * highBloom;

      // Preserve rich singing fundamental bell body (0.62 at full open, up from 0.36!) alongside high-Mach brass radiation
      const chOutRaw =
        ((1.44 - 0.82 * highBloom) * mouthFlow +
          (0.10 + 4.85 * hb110) * mouthRad +
          mouthSteamBreath * (1.0 - 0.58 * highBloom) +
          brassSteamBrilliance * 1.35) *
        ch.gain *
        pressureBalance;

      if (
        !Number.isFinite(dcOut) ||
        !Number.isFinite(ch.lpState) ||
        !Number.isFinite(chOutRaw)
      ) {
        ch.boreBuf.fill(0);
        ch.jetBuf.fill(0);
        ch.lpState = 0.0;
        ch.dcX1 = 0.0;
        ch.dcY1 = 0.0;
        ch.radShearLp1 = 0.0;
        ch.radShearLp2 = 0.0;
        ch.puffMean = 0.0;
        ch.lipEnvSmooth = 0.0;
        ch.prevMouthFlow = 0.0;
      } else {
        ch.boreBuf[w & BUFFER_MASK] = flushDenormal(clamp(dcOut, -3.5, 3.5));
      }
      ch.wIdx = (w + 1) & BUFFER_MASK;

      const safeCh = Number.isFinite(chOutRaw) ? chOutRaw * 0.095 : 0.0;
      ch.lastOut = safeCh;
      ch.lastFreq = ch.fSmooth * (1.0 + 1.984 * ch.overblowBlend);
      ch.rmsAcc += safeCh * safeCh * 24.0;
      ch.rmsCount++;

      bowlPressureSum += ch.lpState;

      const audible = !ch.mute && (!anySolo || ch.solo);
      if (audible) {
        mix += safeCh;
      }
    }

    for (let i = 0; i < 5; i++) {
      this.prevChamberPressures[i] = this.chambers[i].lpState;
    }
    this.bowlAcFeedback = flushDenormal(clamp(bowlPressureSum * this.couplingCoeff * 0.35, -0.025, 0.025));

    const mixAc = mix - this.mixDcX1 + this.mixDcR * this.mixDcY1;
    this.mixDcX1 = flushDenormal(mix);
    this.mixDcY1 = flushDenormal(mixAc);

    let y = this._runBiquad(this.hpSub1, this.mixDcY1);
    y = this._runBiquad(this.hpSub2, y);
    y = this._runBiquad(this.bodyBowlLow, y);
    y = this._runBiquad(this.bodyBowlMid, y);
    y = this._runBiquad(this.radMidPresence, y);
    y = this._runBiquad(this.radShelf, y);
    y = this._runBiquad(this.bellHornLp1, y);
    y = this._runBiquad(this.bellHornLp2, y);

    if (this.oversample === 2) {
      y = this._runBiquad(this.aaFilter, y);
    }

    return Number.isFinite(y) ? y : 0.0;
  }

  process(outLeft, outRight, numFrames) {
    if (this.bypass || this.sleeping) {
      outLeft.fill(0);
      if (outRight && outRight !== outLeft) outRight.fill(0);
      return;
    }

    const os = this.oversample;
    let blockPeak = 0.0;
    for (let i = 0; i < numFrames; i++) {
      let y = 0.0;
      if (os === 2) {
        this._stepPhysicsSample();
        y = this._stepPhysicsSample();
      } else {
        y = this._stepPhysicsSample();
      }

      const bellSpread =
        outRight && outRight !== outLeft
          ? (this.chambers[0].lastOut +
              0.6 * this.chambers[1].lastOut -
              0.6 * this.chambers[3].lastOut -
              this.chambers[4].lastOut) *
            0.035
          : 0.0;
      const lVal = y + bellSpread;
      const absL = Math.abs(lVal);
      const sL =
        absL <= 0.94
          ? lVal
          : (lVal < 0 ? -1 : 1) * (0.94 + 0.05 * Math.tanh((absL - 0.94) / 0.05));
      outLeft[i] = flushDenormal(sL);
      if (absL > blockPeak) blockPeak = absL;
      if (outRight && outRight !== outLeft) {
        const rVal = y - bellSpread;
        const absR = Math.abs(rVal);
        const sR =
          absR <= 0.94
            ? rVal
            : (rVal < 0 ? -1 : 1) * (0.94 + 0.05 * Math.tanh((absR - 0.94) / 0.05));
        outRight[i] = flushDenormal(sR);
        if (absR > blockPeak) blockPeak = absR;
      }
    }

    // Enter zero-CPU idle sleep after 0.5 s of continuous silence with valve closed
    if (this.leverTarget <= 0.0001 && this.leverSmooth <= 0.0001 && blockPeak < 1e-6) {
      this.quietSamples += numFrames;
      if (this.quietSamples >= Math.round(0.5 * this.sampleRate)) {
        this.resetStates();
        this.sleeping = true;
        this.quietSamples = 0;
      }
    } else {
      this.quietSamples = 0;
    }
  }

  consumeTelemetry() {
    for (let i = 0; i < 5; i++) {
      const ch = this.chambers[i];
      const meanSq = ch.rmsCount > 0 ? ch.rmsAcc / ch.rmsCount : 0.0;
      ch.rmsAcc = 0.0;
      ch.rmsCount = 0;
      this.telemetry.steamReplace[i] = ch.ySteam;
      this.telemetry.chamberOnset[i] = ch.onsetSmooth;
      this.telemetry.chamberRmsDb[i] = 10.0 * Math.log10(meanSq + 1e-12);
      this.telemetry.chamberFreqs[i] = ch.lastFreq;
    }
    this.telemetry.lever = this.leverSmooth;
    this.telemetry.valveCv = computePoppetCv(this.leverSmooth);
    this.telemetry.plenumKpaG = this.bowlKpaG;
    this.telemetry.jetVelocity = this.jetVelocity;
    this.telemetry.massFlow = this.massFlowOut;
    this.telemetry.overblowBlend = this.chambers[2].overblowBlend;
    this.telemetry.condensateWet = this.condensateWet;
    return this.telemetry;
  }
}

if (typeof AudioWorkletProcessor !== 'undefined' && typeof registerProcessor === 'function') {
  class C1266WhistleProcessor extends AudioWorkletProcessor {
    constructor(options) {
      super();
      const initCfg = options?.processorOptions?.config ?? null;
      this.core = new WhistleSynthCore(sampleRate, initCfg);
      this.telemetryEnabled = initCfg?.telemetryEnabled !== false;
      this.framesSinceTelemetry = 0;
      this.procAvgMs = 0.0;
      this.procMaxMs = 0.0;
      this.port.onmessage = (ev) => {
        const msg = ev.data;
        if (!msg) return;
        if (msg.type === 'lever') {
          this.core.setLever(msg.value);
        } else if (msg.type === 'config') {
          if (msg.config?.telemetryEnabled !== undefined) {
            this.telemetryEnabled = Boolean(msg.config.telemetryEnabled);
          }
          this.core.applyConfig(msg.config);
        } else if (msg.type === 'reset') {
          this.core.resetStates();
          this.core.sleeping = true;
          this.core.quietSamples = 0;
        } else if (msg.type === 'bypass') {
          this.core.bypass = Boolean(msg.value);
        } else if (msg.type === 'getDiag') {
          this.port.postMessage({
            type: 'diag',
            sleeping: this.core.sleeping,
            bypass: this.core.bypass,
            oversample: this.core.oversample,
            avgMs: this.procAvgMs,
            maxMs: this.procMaxMs,
          });
          this.procMaxMs = 0.0;
        }
      };
    }

    process(_inputs, outputs) {
      const output = outputs[0];
      if (!output || output.length === 0) return true;
      const outL = output[0];
      const outR = output.length > 1 ? output[1] : output[0];
      const t0 = typeof performance !== 'undefined' ? performance.now() : 0;
      this.core.process(outL, outR, outL.length);
      if (typeof performance !== 'undefined') {
        const dtMs = performance.now() - t0;
        this.procAvgMs = this.procAvgMs * 0.96 + dtMs * 0.04;
        if (dtMs > this.procMaxMs) this.procMaxMs = dtMs;
      }

      if (this.telemetryEnabled && !this.core.sleeping && !this.core.bypass) {
        this.framesSinceTelemetry += outL.length;
        if (this.framesSinceTelemetry >= 1536) {
          this.framesSinceTelemetry = 0;
          const t = this.core.consumeTelemetry();
          this.port.postMessage({
            type: 'telemetry',
            lever: t.lever,
            valveCv: t.valveCv,
            plenumKpaG: t.plenumKpaG,
            jetVelocity: t.jetVelocity,
            massFlow: t.massFlow,
            overblowBlend: t.overblowBlend,
            condensateWet: t.condensateWet,
            steamReplace: [...t.steamReplace],
            chamberOnset: [...t.chamberOnset],
            chamberRmsDb: [...t.chamberRmsDb],
            chamberFreqs: [...t.chamberFreqs],
          });
        }
      }
      return true;
    }
  }

  registerProcessor('c1266-whistle-processor', C1266WhistleProcessor);
}

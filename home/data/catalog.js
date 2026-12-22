// Auto-generated from index-B-BBwFMy.js by home/scripts/sync-data.mjs
// Do not edit by hand — update the application bundle and re-run sync-data.mjs.
export const catalog = {
  "generatedFrom": "index-B-BBwFMy.js",
  "generatedAt": "2026-12-22",
  "course": {
    "code": "EEE 242",
    "title": "Electronic Devices & Circuits I Lab",
    "institution": "Southeast University",
    "department": "Department of Computer Science & Engineering",
    "instructor": "Mayukh Mallick"
  },
  "experiments": [
    {
      "id": "exp01",
      "number": 1,
      "title": "Study of I-V Characteristics of Si Diode",
      "subtitle": "Forward & Reverse Bias Behavior, Barrier Potential, and Shockley Diode Curve",
      "manualFile": "Exp 01.pdf",
      "difficulty": "beginner",
      "objectives": [
        "Study the structure and operation of a p-n junction diode.",
        "Understand the working of a p-n junction diode in forward and reverse bias.",
        "Draw and analyze the I-V characteristic curve in forward and reverse bias mode."
      ],
      "learningOutcomes": [
        "Identify anode (p-side) and cathode (n-side) terminals of a diode.",
        "Measure cut-in / threshold voltage (~0.7 V for Si) and reverse saturation current.",
        "Verify experimental readings against the Shockley diode equation and KVL load line."
      ],
      "components": [
        {
          "name": "Silicon p-n Junction Diode",
          "value": "Si (e.g., 1N4007)",
          "quantity": 1,
          "role": "Unidirectional semiconductor switch"
        },
        {
          "name": "DC Power Supply",
          "value": "0–16 V",
          "quantity": 1,
          "role": "Variable biasing voltage source"
        },
        {
          "name": "Series Resistor (R)",
          "value": "1 kΩ",
          "quantity": 1,
          "role": "Current limiting resistor"
        },
        {
          "name": "Ammeter",
          "value": "0–20 mA / µA",
          "quantity": 1,
          "role": "Measures diode current (ID)"
        },
        {
          "name": "Voltmeter",
          "value": "0–16 V",
          "quantity": 1,
          "role": "Measures diode voltage (VD)"
        },
        {
          "name": "Breadboard & Connecting Wires",
          "value": "",
          "quantity": 1,
          "role": "Circuit assembly"
        }
      ],
      "theory": [
        {
          "heading": "p-n Junction & Depletion Region",
          "content": "A diode is a non-linear two-terminal element formed by doping one side of an intrinsic semiconductor with acceptor (trivalent) impurities (p-side) and the other with donor (pentavalent) impurities (n-side). At the junction, mobile carriers diffuse and recombine, leaving behind an uncovered depletion region that creates a potential barrier (~0.7 V for Silicon)."
        },
        {
          "heading": "Forward Bias Condition",
          "content": "Connecting the positive (+) terminal of the DC supply to the anode (p-side) and the negative (−) terminal to the cathode (n-side) forward biases the diode. This reduces the barrier height; once VD exceeds ~0.7 V, holes and electrons cross the junction rapidly and large forward current flows."
        },
        {
          "heading": "Reverse Bias & Avalanche Breakdown",
          "content": "Connecting (−) to anode and (+) to cathode widens the depletion region and increases the barrier potential. Only a tiny minority-carrier reverse saturation current (Is, in pA–µA) flows, so the diode acts nearly as an open switch. At sufficiently high reverse voltage, avalanche breakdown occurs and current rises sharply."
        },
        {
          "heading": "Shockley Diode Equation",
          "content": "The exponential I-V relationship of a p-n junction diode is governed by the Shockley diode equation. Combined with KVL around the series 1 kΩ resistor loop, the operating point (VD, ID) is uniquely determined."
        }
      ],
      "formulas": [
        {
          "latex": "I_D = I_s \\\\left( e^{\\\\frac{V_D}{n V_T}} - 1 \\\\right)",
          "description": "Shockley Diode Equation"
        },
        {
          "latex": "I_D = I_s \\\\left( e^{\\\\frac{V_D}{n V_T}} - 1 \\\\right)",
          "description": "Shockley Diode Equation"
        },
        {
          "latex": "I_D = I_s \\\\left( e^{\\\\frac{V_D}{n V_T}} - 1 \\\\right)",
          "description": "Shockley Diode Equation"
        }
      ],
      "workingPhases": [
        "Step 1: Unbiased Equilibrium",
        "Step 2: Forward Bias (Below Knee)",
        "Step 3: Forward Conduction (Above Knee)",
        "Step 4: Reverse Bias Mode"
      ],
      "procedureCount": 6,
      "simulation": {
        "engineId": "diode-iv",
        "parameters": [
          {
            "id": "Vapplied",
            "label": "DC Supply (Vs)",
            "min": 0,
            "max": 16,
            "defaultRef": "G.Vapplied"
          },
          {
            "id": "R",
            "label": "Series Resistor (R)",
            "min": 100,
            "max": 10000,
            "defaultRef": "G.R"
          },
          {
            "id": "n",
            "label": "Ideality Factor (n)",
            "min": 1,
            "max": 2,
            "defaultRef": "G.n"
          },
          {
            "id": "VBV",
            "label": "Breakdown Voltage (VBV)",
            "min": 5,
            "max": 100,
            "defaultRef": "G.VBV"
          }
        ],
        "outputs": [
          "forward-iv-curve",
          "reverse-iv-curve",
          "operating-point",
          "measurements"
        ],
        "defaults": {
          "material": "si",
          "biasMode": "forward",
          "Is": 1e-12,
          "n": 1,
          "R": 1000,
          "VT": 0.026,
          "Vapplied": 5,
          "VFwdMax": 12,
          "VRevMax": 16,
          "VBV": 50
        }
      },
      "observationTables": [
        "Forward Bias Readings (R = 1 kΩ)",
        "Reverse Bias Readings (0–16 V)"
      ]
    },
    {
      "id": "exp02",
      "number": 2,
      "title": "Study of a Half-Wave Rectifier Circuit with and without Capacitor Filter",
      "subtitle": "AC-to-DC Conversion, CVD Diode Drop, and Capacitor Ripple Reduction",
      "manualFile": "Exp 02.pdf",
      "difficulty": "beginner",
      "objectives": [
        "Study the working of a half-wave rectifier.",
        "Study the operation of a half-wave rectifier with and without capacitor filter.",
        "Analyze the effect of capacitor filter values (1 µF and 4.7 µF) on ripple factor."
      ],
      "learningOutcomes": [
        "Distinguish between pulsating DC and filtered DC output waveforms.",
        "Compute DC average voltage, AC RMS ripple voltage, and ripple factor (γ).",
        "Verify how larger capacitance lowers Vr(p-p) and improves DC smoothness."
      ],
      "components": [
        {
          "name": "Silicon p-n Junction Diode",
          "value": "1N4007 (VD0 ≈ 0.7 V)",
          "quantity": 1,
          "role": "Conducts positive half-cycle and blocks negative half-cycle"
        },
        {
          "name": "Signal Generator",
          "value": "10 Vp-p, 100 Hz Sine",
          "quantity": 1,
          "role": "Supplies AC input voltage Vs"
        },
        {
          "name": "Oscilloscope",
          "value": "Dual Channel (Ch1, Ch2)",
          "quantity": 1,
          "role": "Observes Vs and Vo simultaneously"
        },
        {
          "name": "Load Resistor (RL)",
          "value": "10 kΩ (1 kΩ optional)",
          "quantity": 1,
          "role": "Develops rectified output Vo"
        },
        {
          "name": "Filter Capacitors (C)",
          "value": "1 µF, 4.7 µF",
          "quantity": 2,
          "role": "Stores charge to reduce output ripple"
        },
        {
          "name": "Multimeter (DC & AC mode)",
          "value": "",
          "quantity": 1,
          "role": "Measures Vdc and Vr-rms"
        }
      ],
      "theory": [
        {
          "heading": "Half-Wave Rectification",
          "content": "Rectification is the conversion of alternating current (AC) into direct current (DC) using the unidirectional conduction of a diode. In a positive half-wave rectifier, a single diode passes only the positive half-cycle and blocks the negative half-cycle, leaving pulsating DC across load RL."
        },
        {
          "heading": "CVD Diode Model vs Ideal Diode",
          "content": "Using the Constant Voltage Drop (CVD) model for a practical silicon diode, VD0 ≈ 0.7 V is subtracted from the input peak Vm whenever the diode conducts. Thus the rectified peak output is Vp = Vm − VD0, and conduction starts slightly after 0° when Vs > 0.7 V."
        },
        {
          "heading": "Capacitor Filter Action & Ripple Factor",
          "content": "Connecting a capacitor C in parallel with RL smooths the pulsating DC. During the positive peak, the diode conducts and charges C up to Vp. Once Vs falls below Vc, the diode reverse-biases and C discharges slowly through RL, sustaining Vo until the next positive peak. Ripple factor γ = Vr,rms / Vdc measures remaining AC ripple; lower γ means smoother DC."
        }
      ],
      "formulas": [
        {
          "latex": "V_p = V_m - V_{D0}",
          "description": "Peak output voltage (CVD model, VD0 ≈ 0.7 V for Si)"
        },
        {
          "latex": "V_p = V_m - V_{D0}",
          "description": "Peak output voltage (CVD model, VD0 ≈ 0.7 V for Si)"
        },
        {
          "latex": "V_p = V_m - V_{D0}",
          "description": "Peak output voltage (CVD model, VD0 ≈ 0.7 V for Si)"
        },
        {
          "latex": "V_p = V_m - V_{D0}",
          "description": "Peak output voltage (CVD model, VD0 ≈ 0.7 V for Si)"
        },
        {
          "latex": "V_p = V_m - V_{D0}",
          "description": "Peak output voltage (CVD model, VD0 ≈ 0.7 V for Si)"
        }
      ],
      "workingPhases": [
        "Positive Half-Cycle (No Filter)",
        "Negative Half-Cycle (No Filter)",
        "Filter Charging Interval",
        "Filter Discharging Interval"
      ],
      "procedureCount": 7,
      "simulation": {
        "engineId": "rectifier",
        "parameters": [
          {
            "id": "Vm",
            "label": "Peak Input (Vm)",
            "min": 1,
            "max": 20,
            "defaultRef": "nt.Vm"
          },
          {
            "id": "frequency",
            "label": "Frequency (f)",
            "min": 20,
            "max": 2000,
            "defaultRef": "nt.frequency"
          },
          {
            "id": "RL",
            "label": "Load Resistance (RL)",
            "min": 500,
            "max": 50000,
            "defaultRef": "nt.RL"
          },
          {
            "id": "C",
            "label": "Filter Capacitor (C)",
            "min": 0,
            "max": 0.000022,
            "defaultRef": "nt.C"
          }
        ],
        "outputs": [
          "waveform",
          "measurements"
        ],
        "defaults": {
          "type": "half-wave",
          "polarity": "positive",
          "diodeType": "si",
          "Vm": 5,
          "frequency": 100,
          "RL": 10000,
          "VD0": 0.7,
          "C": 0,
          "cycles": 5,
          "samplesPerCycle": 360
        }
      },
      "observationTables": [
        "Half-Wave Rectifier Comparison (No Cap vs 1 µF vs 4.7 µF)"
      ]
    },
    {
      "id": "exp03",
      "number": 3,
      "title": "Study of a Full-Wave Rectifier Circuit with and without Capacitor Filter",
      "subtitle": "Four-Diode Bridge Topology, Double Ripple Frequency (2f), and CVD Two-Diode Drop",
      "manualFile": "Exp 03.pdf",
      "difficulty": "beginner",
      "objectives": [
        "Study the working of a full-wave bridge rectifier.",
        "Study the operation of full-wave rectifier with and without capacitor filter.",
        "Analyze the effect of capacitor filter values (1 µF and 4.7 µF) and compare with half-wave rectification."
      ],
      "learningOutcomes": [
        "Trace the conducting diode pairs in both positive (D2, D3) and negative (D1, D4) half-cycles.",
        "Measure individual diode forward drop via VD = (Vin,max − Vout,max) / 2.",
        "Explain why bridge rectification doubles DC output and halves filtered ripple compared to HWR."
      ],
      "components": [
        {
          "name": "Silicon p-n Junction Diodes",
          "value": "1N4007 (4× Bridge)",
          "quantity": 4,
          "role": "Rectifies both half-cycles into unidirectional load current"
        },
        {
          "name": "Signal Generator",
          "value": "4 Vp-p, 1 kHz (or 10 Vp-p)",
          "quantity": 1,
          "role": "AC input voltage source"
        },
        {
          "name": "Oscilloscope",
          "value": "Dual Channel (Ch1, Ch2)",
          "quantity": 1,
          "role": "Observes AC input and bridge output"
        },
        {
          "name": "Load Resistor (RL)",
          "value": "1.2 kΩ",
          "quantity": 1,
          "role": "Load resistor across DC rails"
        },
        {
          "name": "Filter Capacitors (C)",
          "value": "1 µF, 4.7 µF",
          "quantity": 2,
          "role": "Ripple reduction filter"
        },
        {
          "name": "Multimeter (DC & AC mode)",
          "value": "",
          "quantity": 1,
          "role": "Measures Vdc and Vr-rms"
        }
      ],
      "theory": [
        {
          "heading": "Diode Bridge Full-Wave Rectifier",
          "content": "A diode bridge rectifier uses four diodes arranged in a closed bridge without requiring a center-tapped transformer. During each half-cycle, two diodes conduct in series while the other two are reverse biased, forcing load current through RL in the exact same direction for both halves."
        },
        {
          "heading": "Two Diode Drops (CVD Model)",
          "content": "Because current passes through two conducting diodes in series during every half-cycle, the output peak voltage is reduced by 2·VD0 ≈ 1.4 V for silicon diodes: Vp = Vm − 2·VD0. Thus VD = (Vin,max − Vout,max) / 2."
        },
        {
          "heading": "Higher Output & Double Ripple Frequency",
          "content": "Since both half-cycles contribute to output, average DC doubles (2Vp/π), unfiltered ripple factor drops from 1.21 to 0.483, and with a filter capacitor the discharge time is halved because recharge pulses arrive at 2f."
        }
      ],
      "formulas": [
        {
          "latex": "V_p = V_m - 2V_{D0}, \\\\qquad V_D = \\\\frac{V_{in,\\\\max} - V_{out,\\\\max}}{2}",
          "description": "Peak output with two series Si drops and manual diode drop formula"
        },
        {
          "latex": "V_p = V_m - 2V_{D0}, \\\\qquad V_D = \\\\frac{V_{in,\\\\max} - V_{out,\\\\max}}{2}",
          "description": "Peak output with two series Si drops and manual diode drop formula"
        },
        {
          "latex": "V_p = V_m - 2V_{D0}, \\\\qquad V_D = \\\\frac{V_{in,\\\\max} - V_{out,\\\\max}}{2}",
          "description": "Peak output with two series Si drops and manual diode drop formula"
        },
        {
          "latex": "V_p = V_m - 2V_{D0}, \\\\qquad V_D = \\\\frac{V_{in,\\\\max} - V_{out,\\\\max}}{2}",
          "description": "Peak output with two series Si drops and manual diode drop formula"
        }
      ],
      "workingPhases": [
        "Positive Half-Cycle",
        "Negative Half-Cycle",
        "With Capacitor Filter (1 µF / 4.7 µF)"
      ],
      "procedureCount": 6,
      "simulation": {
        "engineId": "rectifier",
        "parameters": [
          {
            "id": "Vm",
            "label": "Peak Input (Vm)",
            "min": 1,
            "max": 20,
            "defaultRef": "rt.Vm"
          },
          {
            "id": "frequency",
            "label": "Frequency (f)",
            "min": 50,
            "max": 5000,
            "defaultRef": "rt.frequency"
          },
          {
            "id": "RL",
            "label": "Load Resistance (RL)",
            "min": 200,
            "max": 20000,
            "defaultRef": "rt.RL"
          },
          {
            "id": "C",
            "label": "Filter Capacitor (C)",
            "min": 0,
            "max": 0.000022,
            "defaultRef": "rt.C"
          }
        ],
        "outputs": [
          "waveform",
          "measurements"
        ],
        "defaults": {
          "type": "full-wave",
          "polarity": "positive",
          "diodeType": "si",
          "Vm": 5,
          "frequency": 1000,
          "RL": 1200,
          "VD0": 0.7,
          "C": 0,
          "cycles": 5,
          "samplesPerCycle": 360
        }
      },
      "observationTables": [
        "Full-Wave Bridge Rectifier Readings"
      ]
    },
    {
      "id": "exp04",
      "number": 4,
      "title": "Study of Clipper Circuits",
      "subtitle": "Biased Parallel Positive, Negative, and Combinational Diode Clippers",
      "manualFile": "Exp 04.pdf",
      "difficulty": "intermediate",
      "objectives": [
        "Study diode applications in waveform clipping (limiting) circuits.",
        "Understand the working and design of biased parallel positive, negative, and combinational clipper circuits.",
        "Measure Vmin, Vmax, and Vpp across all three experimental configurations."
      ],
      "learningOutcomes": [
        "Predict exact clipping thresholds for both ideal (0 V) and practical Si (0.7 V) diodes.",
        "Explain why series resistor R1 drops the excess input voltage whenever the shunt diode conducts.",
        "Design a double-ended combinational clipper to limit output amplitude symmetrically."
      ],
      "components": [
        {
          "name": "Silicon Diodes (1N4007)",
          "value": "1N4007 (VD0 ≈ 0.7 V)",
          "quantity": 2,
          "role": "Clips signal above or below threshold"
        },
        {
          "name": "Series Resistor (R1 / RL)",
          "value": "1.2 kΩ",
          "quantity": 1,
          "role": "Drops excess voltage and limits diode current"
        },
        {
          "name": "Signal Generator",
          "value": "10 Vp (20 Vp-p), 1 kHz",
          "quantity": 1,
          "role": "Supplies AC sine input Vin"
        },
        {
          "name": "DC Power Supply (Vbias)",
          "value": "3 V",
          "quantity": 2,
          "role": "Sets reference clipping level"
        },
        {
          "name": "Oscilloscope",
          "value": "Dual Channel",
          "quantity": 1,
          "role": "Observes Vin and Vout simultaneously"
        },
        {
          "name": "Breadboard & Connecting Wires",
          "value": "",
          "quantity": 1,
          "role": "Circuit assembly"
        }
      ],
      "theory": [
        {
          "heading": "Principle of Clipper (Limiter) Circuits",
          "content": "A clipper prevents the output voltage from exceeding a predetermined reference level without distorting the remaining portion of the signal. Unlike clampers, clippers use only resistors and non-linear diodes — no energy storage elements like capacitors."
        },
        {
          "heading": "Biased Parallel Positive Clipper (Fig. 2)",
          "content": "Diode D1 points downward in series with +3 V DC bias. When Vin > Vbias + 0.7 V (+3.7 V), D1 turns ON and clamps Vout to +3.7 V while R1 drops the excess voltage. When Vin < +3.7 V, D1 is OFF and Vout = Vin unchanged down to −10 V."
        },
        {
          "heading": "Biased Parallel Negative & Combinational Clippers (Fig. 3 & 4)",
          "content": "Reversing D1 (pointing upward) and Vbias (−3 V) creates a negative clipper that clamps below −(3 + 0.7) = −3.7 V. Placing both biased diode branches in parallel produces a combinational clipper that limits Vout between −3.7 V and +3.7 V (Vpp = 7.4 V)."
        }
      ],
      "formulas": [
        {
          "latex": "V_{\\\\text{clip},+} = V_{\\\\text{bias}} + V_{D0} = 3 + 0.7 = +3.7\\\\,\\\\text{V}",
          "description": "Positive clipping threshold (Figure 2, 1N4007 Si diode)"
        },
        {
          "latex": "V_{\\\\text{clip},+} = V_{\\\\text{bias}} + V_{D0} = 3 + 0.7 = +3.7\\\\,\\\\text{V}",
          "description": "Positive clipping threshold (Figure 2, 1N4007 Si diode)"
        },
        {
          "latex": "V_{\\\\text{clip},+} = V_{\\\\text{bias}} + V_{D0} = 3 + 0.7 = +3.7\\\\,\\\\text{V}",
          "description": "Positive clipping threshold (Figure 2, 1N4007 Si diode)"
        }
      ],
      "workingPhases": [
        "Linear Pass Region (Diodes OFF)",
        "Positive Clipping Interval (D1 ON)",
        "Negative Clipping Interval (D2 ON)"
      ],
      "procedureCount": 5,
      "simulation": {
        "engineId": "clipper",
        "parameters": [
          {
            "id": "Vm",
            "label": "Peak Input (Vm)",
            "min": 1,
            "max": 20,
            "defaultRef": "lt.Vm"
          },
          {
            "id": "Vbias",
            "label": "Bias Voltage (Vbias)",
            "min": 0,
            "max": 12,
            "defaultRef": "lt.Vbias"
          },
          {
            "id": "R1",
            "label": "Series Resistor (R1)",
            "min": 200,
            "max": 10000,
            "defaultRef": "lt.R1"
          },
          {
            "id": "frequency",
            "label": "Frequency (f)",
            "min": 100,
            "max": 10000,
            "defaultRef": "lt.frequency"
          }
        ],
        "outputs": [
          "waveform",
          "measurements"
        ],
        "defaults": {
          "config": "positive",
          "diodeType": "si",
          "Vm": 10,
          "frequency": 1000,
          "Vbias": 3,
          "R1": 1200,
          "VD0": 0.7,
          "samplesPerCycle": 360,
          "cycles": 2
        }
      },
      "observationTables": [
        "Clipper Configurations Comparison"
      ]
    },
    {
      "id": "exp05",
      "number": 5,
      "title": "Study of Clamper Circuits",
      "subtitle": "Positive & Negative Clampers with Positive and Negative DC Bias",
      "manualFile": "Exp 05.pdf",
      "difficulty": "intermediate",
      "objectives": [
        "Study diode and capacitor applications in clamper (DC restorer) circuits.",
        "Understand positive/negative and biased/unbiased clamper circuits.",
        "Verify that output peak-to-peak amplitude Vpp equals input Vpp while the DC baseline shifts."
      ],
      "learningOutcomes": [
        "Determine exact clamping voltage levels for all four manual configurations (a)–(d).",
        "Explain the charging and holding mechanism of the series coupling capacitor C.",
        "Verify the RC time-constant requirement (RC >> T) to prevent output waveform droop."
      ],
      "components": [
        {
          "name": "Silicon Diode (1N4007)",
          "value": "1N4007 (VD0 ≈ 0.7 V)",
          "quantity": 1,
          "role": "Clamps peak to desired DC reference"
        },
        {
          "name": "Coupling Capacitor (C)",
          "value": "e.g. 10 µF (user-selected)",
          "quantity": 1,
          "role": "Stores DC offset voltage VC"
        },
        {
          "name": "Load Resistor (R)",
          "value": "e.g. 100 kΩ (RC >> T)",
          "quantity": 1,
          "role": "Discharge path with high RC time constant"
        },
        {
          "name": "Signal Generator",
          "value": "10 Vp (20 Vp-p), 1 kHz",
          "quantity": 1,
          "role": "Supplies AC input Vin"
        },
        {
          "name": "DC Power Supply (Vbias)",
          "value": "5 V",
          "quantity": 1,
          "role": "Sets shifted clamp reference"
        },
        {
          "name": "Oscilloscope",
          "value": "Dual Channel (DC Coupling)",
          "quantity": 1,
          "role": "Observes Vin and Vo DC shift"
        }
      ],
      "theory": [
        {
          "heading": "DC Level Shifting Principle",
          "content": "A clamper (DC restorer / level shifter) adds a steady DC voltage to an AC waveform, shifting its peaks up or down without changing peak-to-peak amplitude Vpp. A capacitor C in series with the source stores charge during diode conduction and acts like a DC battery Vout = Vin + Vc."
        },
        {
          "heading": "Positive Clamper Configurations (a) & (b)",
          "content": "With diode pointing upward (cathode at output), the negative peak is clamped. In (a) unbiased positive clamper, the negative peak sits at −0.7 V (0 V ideal) and positive peak rises to +(2Vm − 0.7 V). In (b) positive clamper with negative bias (−Vr = −5 V), the negative peak is pulled down to −(Vr + 0.7 V) = −5.7 V."
        },
        {
          "heading": "Negative Clamper Configurations (c) & (d)",
          "content": "With diode pointing downward (anode at output), the positive peak is clamped. In (c) unbiased negative clamper, the positive peak clamps at +0.7 V (0 V ideal) and negative peak drops to −(2Vm − 0.7 V). In (d) negative clamper with positive bias (+Vr = +5 V), the positive peak is raised to +(Vr + 0.7 V) = +5.7 V."
        },
        {
          "heading": "Time Constant Requirement (RC >> T)",
          "content": "During the non-conducting interval, C slowly discharges through R. To maintain a constant DC offset without waveform droop, the time constant τ = R·C must be much larger than the signal period T (typically τ ≥ 100·T). Also set the oscilloscope to DC coupling."
        }
      ],
      "formulas": [
        {
          "latex": "V_{\\\\text{out}}(t) = V_{in}(t) + V_C",
          "description": "Clamped output equals input shifted by capacitor DC voltage VC"
        },
        {
          "latex": "V_{\\\\text{out}}(t) = V_{in}(t) + V_C",
          "description": "Clamped output equals input shifted by capacitor DC voltage VC"
        },
        {
          "latex": "V_{\\\\text{out}}(t) = V_{in}(t) + V_C",
          "description": "Clamped output equals input shifted by capacitor DC voltage VC"
        },
        {
          "latex": "V_{\\\\text{out}}(t) = V_{in}(t) + V_C",
          "description": "Clamped output equals input shifted by capacitor DC voltage VC"
        }
      ],
      "workingPhases": [
        "Positive Clamper: Charging Peak",
        "Positive Clamper: Holding & Shifting",
        "Negative Clamper: Charging Peak"
      ],
      "procedureCount": 6,
      "simulation": {
        "engineId": "clamper",
        "parameters": [
          {
            "id": "Vm",
            "label": "Peak Input (Vm)",
            "min": 1,
            "max": 20,
            "defaultRef": "K.Vm"
          },
          {
            "id": "Vbias",
            "label": "Bias Voltage (Vr)",
            "min": 0,
            "max": 12,
            "defaultRef": "K.Vbias"
          },
          {
            "id": "R",
            "label": "Load Resistor (R)",
            "min": 1000,
            "max": 200000,
            "defaultRef": "K.R"
          },
          {
            "id": "C",
            "label": "Capacitor (C)",
            "min": 5e-7,
            "max": 0.000047,
            "defaultRef": "K.C"
          },
          {
            "id": "frequency",
            "label": "Frequency (f)",
            "min": 100,
            "max": 5000,
            "defaultRef": "K.frequency"
          }
        ],
        "outputs": [
          "waveform",
          "measurements"
        ],
        "defaults": {
          "config": "positive",
          "waveform": "sine",
          "diodeType": "si",
          "Vm": 10,
          "frequency": 1000,
          "Vbias": 5,
          "VD0": 0.7,
          "R": 100000,
          "C": 0.00001,
          "cycles": 6,
          "samplesPerCycle": 360
        }
      },
      "observationTables": [
        "Clamper Configurations (a)–(d)"
      ]
    }
  ],
  "library": [
    {
      "id": "diode-1n4007",
      "name": "Silicon p-n Junction Diode (1N4007)",
      "category": "Semiconductor",
      "modelNumber": "1N4007",
      "function": "Allows electric current to flow easily in one direction (Anode → Cathode) while blocking reverse flow.",
      "applications": [
        "Half-Wave & Full-Wave Rectifiers",
        "Signal Clippers (Limiters)",
        "DC Clamper Circuits",
        "Reverse Polarity Protection"
      ]
    },
    {
      "id": "resistor",
      "name": "Carbon Film Resistor",
      "category": "Passive",
      "modelNumber": "1/4 W Axial",
      "function": "Limits current flow and creates controlled voltage drops proportional to current (V = I·R).",
      "applications": [
        "Diode Current Limiting",
        "Rectifier Load (RL)",
        "Clipper Series Dropper (R1)",
        "Clamper Discharge Path"
      ]
    },
    {
      "id": "capacitor",
      "name": "Electrolytic Capacitor",
      "category": "Passive",
      "modelNumber": "Radial Polarized",
      "function": "Stores electric charge in an electrostatic field and opposes sudden changes in voltage.",
      "applications": [
        "Rectifier Ripple Filter",
        "Clamper DC Level Coupling",
        "AC Coupling / DC Blocking"
      ]
    },
    {
      "id": "dc-supply",
      "name": "Variable DC Power Supply",
      "category": "Source",
      "modelNumber": "0–30 V Bench PSU",
      "function": "Supplies regulated, adjustable direct current (DC) voltage for biasing diodes and reference rails.",
      "applications": [
        "Forward/Reverse Bias Sweep",
        "Clipper Threshold Biasing",
        "Clamper Level Reference"
      ]
    },
    {
      "id": "signal-gen",
      "name": "Function / Signal Generator",
      "category": "Source",
      "modelNumber": "AC Waveform Source",
      "function": "Generates precise sinusoidal, square, or triangular AC signals with tunable amplitude and frequency.",
      "applications": [
        "Rectifier AC Source",
        "Clipper & Clamper Input Testing"
      ]
    },
    {
      "id": "oscilloscope",
      "name": "Dual-Channel Digital Oscilloscope",
      "category": "Instrument",
      "modelNumber": "DSO (CH1 & CH2)",
      "function": "Plots time-domain voltage waveforms (V vs t) on two channels simultaneously to compare input and output.",
      "applications": [
        "Rectified Waveform Inspection",
        "Ripple Measurement (Cursors)",
        "Clipping & Clamping Verification"
      ]
    },
    {
      "id": "multimeter",
      "name": "Digital Multimeter (Ammeter / Voltmeter)",
      "category": "Instrument",
      "modelNumber": "DMM (DC / AC)",
      "function": "Measures DC voltage, AC RMS voltage, DC current (µA/mA), and component resistance.",
      "applications": [
        "I-V Curve Data Collection",
        "Ripple Factor Calculation (Vr-rms / Vdc)"
      ]
    },
    {
      "id": "breadboard",
      "name": "Solderless Breadboard",
      "category": "Prototyping",
      "modelNumber": "830-Point Board",
      "function": "Allows rapid, solderless assembly of electronic circuits using spring-clip socket strips.",
      "applications": [
        "All 5 EEE 242 Laboratory Experiments"
      ]
    }
  ],
  "defaults": {
    "diode": {
      "material": "si",
      "biasMode": "forward",
      "Is": 1e-12,
      "n": 1,
      "R": 1000,
      "VT": 0.026,
      "Vapplied": 5,
      "VFwdMax": 12,
      "VRevMax": 16,
      "VBV": 50
    },
    "halfWave": {
      "type": "half-wave",
      "polarity": "positive",
      "diodeType": "si",
      "Vm": 5,
      "frequency": 100,
      "RL": 10000,
      "VD0": 0.7,
      "C": 0,
      "cycles": 5,
      "samplesPerCycle": 360
    },
    "fullWave": {
      "type": "full-wave",
      "polarity": "positive",
      "diodeType": "si",
      "Vm": 5,
      "frequency": 1000,
      "RL": 1200,
      "VD0": 0.7,
      "C": 0,
      "cycles": 5,
      "samplesPerCycle": 360
    },
    "clipper": {
      "config": "positive",
      "diodeType": "si",
      "Vm": 10,
      "frequency": 1000,
      "Vbias": 3,
      "R1": 1200,
      "VD0": 0.7,
      "samplesPerCycle": 360,
      "cycles": 2
    },
    "clamper": {
      "config": "positive",
      "waveform": "sine",
      "diodeType": "si",
      "Vm": 10,
      "frequency": 1000,
      "Vbias": 5,
      "VD0": 0.7,
      "R": 100000,
      "C": 0.00001,
      "cycles": 6,
      "samplesPerCycle": 360
    }
  },
  "tabs": [
    "simulation",
    "circuit",
    "working",
    "theory",
    "overview",
    "datasheet"
  ]
}

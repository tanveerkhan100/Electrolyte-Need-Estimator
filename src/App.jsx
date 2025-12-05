import React, { useState } from "react";
import "./App.css"; // optional depending on your project

export default function ElectrolyteNeedEstimator() {
  const [inputs, setInputs] = useState({
    weight: "",
    workoutIntensity: "light",
    sweating: "normal",
    fastingHours: "",
    climate: "mild",
  });

  const [result, setResult] = useState(null);

  const inputBase =
    "w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm";

  const handleChange = (field, value) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const estimateElectrolytes = () => {
    const weight = Number(inputs.weight);
    const fastingHours = Number(inputs.fastingHours);

    if (!weight || weight < 30) {
      return alert("Please enter a valid weight (30+ kg).");
    }

    // -----------------------------
    // BASE ELECTROLYTE ESTIMATIONS
    // -----------------------------

    let sodium = 1500; // mg
    let potassium = 2500; // mg
    let magnesium = 300; // mg

    // Workout intensity adjustments
    if (inputs.workoutIntensity === "moderate") {
      sodium += 400;
      potassium += 300;
    } else if (inputs.workoutIntensity === "intense") {
      sodium += 800;
      potassium += 500;
      magnesium += 40;
    }

    // Sweating rate
    if (inputs.sweating === "high") {
      sodium += 700;
      potassium += 400;
    }

    // Climate adjustments
    if (inputs.climate === "hot") {
      sodium += 500;
      potassium += 350;
    } else if (inputs.climate === "veryHot") {
      sodium += 900;
      potassium += 500;
      magnesium += 30;
    }

    // Fasting hours
    if (fastingHours >= 16 && fastingHours <= 20) {
      sodium += 300;
      magnesium += 20;
    } else if (fastingHours > 20) {
      sodium += 450;
      magnesium += 40;
    }

    // Weight scaling (light scaling)
    sodium += weight * 2;
    potassium += weight * 3;

    const resultData = {
      sodium,
      potassium,
      magnesium,
      summary: buildSummary(inputs),
      tips: buildTips(inputs),
    };

    setResult(resultData);
  };

  const buildSummary = (inputs) => {
    const parts = [];

    if (inputs.workoutIntensity === "light")
      parts.push("Light exercise with minimal additional electrolyte loss.");
    if (inputs.workoutIntensity === "moderate")
      parts.push("Moderate workouts increase sweat-related sodium loss.");
    if (inputs.workoutIntensity === "intense")
      parts.push("Intense workouts significantly increase electrolyte needs.");

    if (inputs.sweating === "high")
      parts.push("You report high sweating, increasing sodium + potassium needs.");

    if (inputs.climate === "hot")
      parts.push("Hot climate increases sweat loss and hydration needs.");
    if (inputs.climate === "veryHot")
      parts.push("Very hot climate strongly elevates electrolyte requirements.");

    if (inputs.fastingHours >= 16)
      parts.push("Long fasting windows reduce electrolyte intake and increase baseline needs.");

    return parts.join(" ");
  };

  const buildTips = (inputs) => {
    const tips = [];

    if (inputs.sweating === "high" || inputs.workoutIntensity === "intense") {
      tips.push("Consider adding 500–1000 mg sodium during long or sweaty workouts.");
      tips.push("A simple mixture: water + salt + lemon can replenish lost sodium.");
    }

    if (inputs.fastingHours >= 16) {
      tips.push("During fasting, electrolytes do not break a fast. Add salt to water if needed.");
      tips.push("Consider magnesium glycinate at night for muscle relaxation.");
    }

    if (inputs.climate === "hot" || inputs.climate === "veryHot") {
      tips.push("Increase hydration throughout the day, not only after sweating.");
    }

    tips.push("Potassium-rich foods: bananas, potatoes, coconut water, leafy greens.");
    tips.push("Magnesium sources: nuts, seeds, dark chocolate, supplements if needed.");

    return tips;
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold text-center mb-2">
          Electrolyte Need Estimator
        </h2>
        <p className="text-gray-500 text-xs text-center mb-5">
          Estimates daily sodium, potassium, and magnesium needs based on
          activity, sweat, fasting, and climate. Not medical advice.
        </p>

        <div className="space-y-4">
          {/* Weight */}
          <div>
            <label className="text-sm font-medium block">Weight (kg)</label>
            <input
              type="number"
              className={inputBase}
              placeholder="e.g. 70"
              value={inputs.weight}
              onChange={(e) => handleChange("weight", e.target.value)}
            />
          </div>

          {/* Workout intensity */}
          <div>
            <label className="text-sm font-medium block">Workout Intensity</label>
            <select
              className={inputBase}
              value={inputs.workoutIntensity}
              onChange={(e) => handleChange("workoutIntensity", e.target.value)}
            >
              <option value="light">Light (walking, chores)</option>
              <option value="moderate">Moderate (gym 30–45m)</option>
              <option value="intense">Intense (heavy training)</option>
            </select>
          </div>

          {/* Sweating */}
          <div>
            <label className="text-sm font-medium block">Sweating Level</label>
            <select
              className={inputBase}
              value={inputs.sweating}
              onChange={(e) => handleChange("sweating", e.target.value)}
            >
              <option value="normal">Normal</option>
              <option value="high">High Sweating</option>
            </select>
          </div>

          {/* Fasting hours */}
          <div>
            <label className="text-sm font-medium block">
              Fasting Hours (0–24)
            </label>
            <input
              type="number"
              className={inputBase}
              placeholder="e.g. 16"
              value={inputs.fastingHours}
              onChange={(e) => handleChange("fastingHours", e.target.value)}
            />
          </div>

          {/* Climate */}
          <div>
            <label className="text-sm font-medium block">Climate</label>
            <select
              className={inputBase}
              value={inputs.climate}
              onChange={(e) => handleChange("climate", e.target.value)}
            >
              <option value="mild">Mild / Indoor</option>
              <option value="hot">Hot Climate</option>
              <option value="veryHot">Very Hot Climate</option>
            </select>
          </div>

          <button
            onClick={estimateElectrolytes}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-sm transition"
          >
            Estimate Electrolyte Needs
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="bg-gray-50 p-4 rounded-lg shadow-inner mt-6">
            <h3 className="text-lg font-medium mb-2">
              Recommended Daily Electrolytes
            </h3>

            <ul className="text-sm text-gray-700 space-y-2">
              <li>
                <strong>Sodium:</strong> {result.sodium.toLocaleString()} mg
              </li>
              <li>
                <strong>Potassium:</strong> {result.potassium.toLocaleString()} mg
              </li>
              <li>
                <strong>Magnesium:</strong> {result.magnesium.toLocaleString()} mg
              </li>
            </ul>

            <hr className="my-3" />

            <h4 className="font-semibold text-sm mb-1">Your Context Summary:</h4>
            <p className="text-sm text-gray-700">{result.summary}</p>

            <h4 className="font-semibold text-sm mt-3 mb-1">Helpful Tips:</h4>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {result.tips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>

            <p className="text-[11px] text-gray-400 mt-3">
              This estimator is for educational use and does not replace medical
              advice.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

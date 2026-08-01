import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator } from 'lucide-react';

function BmiCalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState(null);

  function calculateBmi(e) {
    e.preventDefault();
    const heightM = parseFloat(height) / 100;
    const weightKg = parseFloat(weight);

    if (!heightM || !weightKg || heightM <= 0 || weightKg <= 0) {
      setResult({ error: 'Please enter valid height and weight' });
      return;
    }

    const bmi = weightKg / (heightM * heightM);
    let category = '';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi < 25) category = 'Normal';
    else if (bmi < 30) category = 'Overweight';
    else category = 'Obese';

    setResult({ value: bmi.toFixed(1), category });
  }

  return (
    <section className="py-24 px-6 bg-bg">
      <div className="max-w-2xl mx-auto text-center">
        <Calculator className="text-primary mx-auto mb-4" size={36} />
        <h2 className="text-4xl font-bold text-white mb-4">Check Your BMI</h2>
        <p className="text-text-muted text-lg mb-10">A quick starting point before you begin your journey.</p>

        <motion.form
          onSubmit={calculateBmi}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <input
              type="number"
              placeholder="Height (cm)"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="p-3 rounded-lg bg-black/30 text-white border border-white/10"
              required
            />
            <input
              type="number"
              placeholder="Weight (kg)"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="p-3 rounded-lg bg-black/30 text-white border border-white/10"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold mb-6"
          >
            Calculate BMI
          </button>

          {result && !result.error && (
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-1">{result.value}</div>
              <div className="text-primary font-medium">{result.category}</div>
            </div>
          )}
          {result?.error && <p className="text-primary text-sm">{result.error}</p>}
        </motion.form>
      </div>
    </section>
  );
}

export default BmiCalculator;
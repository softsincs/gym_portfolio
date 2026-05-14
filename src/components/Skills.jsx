import React from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const Skills = () => {
  const data = {
    labels: ['Power', 'Speed', 'Defense', 'Footwork', 'Stamina', 'Ring IQ'],
    datasets: [
      {
        label: 'Fighter Attributes',
        data: [95, 90, 88, 92, 98, 96],
        backgroundColor: 'rgba(211, 47, 47, 0.4)',
        borderColor: 'rgba(211, 47, 47, 1)',
        borderWidth: 2,
        pointBackgroundColor: '#FFFFFF',
        pointBorderColor: 'rgba(211, 47, 47, 1)',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(211, 47, 47, 1)',
      },
    ],
  };

  const options = {
    scales: {
      r: {
        angleLines: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        pointLabels: {
          color: '#F5F5F5',
          font: {
            family: "'Inter', sans-serif",
            size: 14,
            weight: '500',
          },
        },
        ticks: {
          display: false,
          min: 0,
          max: 100,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <section id="skills" style={{ backgroundColor: 'var(--card-bg)' }}>
      <h2 className="section-title">Elite Attributes</h2>
      
      <div className="chart-container" style={{ position: 'relative', height: '400px', width: '100%', maxWidth: '600px', margin: '0 auto' }}>
        <Radar data={data} options={options} />
      </div>
      <p style={{ marginTop: '2rem', color: 'var(--text-secondary)', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.9rem' }}>
        Statistical breakdown of peak championship performance.
      </p>
    </section>
  );
};

export default Skills;

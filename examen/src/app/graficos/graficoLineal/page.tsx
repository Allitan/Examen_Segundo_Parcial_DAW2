'use client';
import React from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { useData } from '@/app/Providers/DataProvider'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const GraficoLineal = () => {
    const { promedioValorData, loading, error } = useData()

    if (loading) return <p>Cargando gráfico lineal...</p>
    if (error) return <p style={{ color: 'red' }}>Error: {error}</p>
    if (!promedioValorData || promedioValorData.length === 0) return <p>No hay datos de productos para mostrar.</p>

    const data = {
        labels: promedioValorData.map(item => item.categorycode),
        datasets: [{
            label: 'Valor Promedio',
            data: promedioValorData.map(item => parseFloat(item.promedio_valor)),
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1,
        }]
    };

    return (
        <div style={{ maxWidth: '800px', margin: 'auto' }}>
            <h2>Valor Promedio de Productos por Categoría</h2>
            <Line data={data}/>
        </div>
    );
};

export default GraficoLineal
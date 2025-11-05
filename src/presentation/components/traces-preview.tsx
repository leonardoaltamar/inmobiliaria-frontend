'use client';

import { PropertyTrace } from '../../domain/entities/inmobiliaria';

interface TracesPreviewProps {
    traces: PropertyTrace[];
    onViewAll: () => void;
}

export function TracesPreview({ traces, onViewAll }: TracesPreviewProps) {
    if (!traces || traces.length === 0) {
        return null;
    }

    const latestTrace = traces.sort((a, b) =>
        new Date(b.fechaVenta).getTime() - new Date(a.fechaVenta).getTime()
    )[0];

    const totalValue = traces.reduce((sum, trace) => sum + trace.valor, 0);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            notation: 'compact',
        }).format(amount);
    };

    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat('es-CO', {
            year: 'numeric',
            month: 'short',
        }).format(date);
    };

    return (
        <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
            <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-blue-900">Historial de Transacciones</h4>
                <button
                    onClick={onViewAll}
                    className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                >
                    Ver todo →
                </button>
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Última transacción:</span>
                    <span className="font-medium text-gray-900">
                        {formatDate(latestTrace.fechaVenta)}
                    </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Valor total histórico:</span>
                    <span className="font-medium text-green-600">
                        {formatCurrency(totalValue)}
                    </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Total de registros:</span>
                    <span className="font-medium text-blue-600">
                        {traces.length} transacciones
                    </span>
                </div>
            </div>
        </div>
    );
}
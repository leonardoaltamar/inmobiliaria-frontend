'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Inmobiliaria } from '../../domain/entities/inmobiliaria';
import { ImageGalleryModal } from './image-gallery-modal';
import { PropertyTracesModal } from './property-traces-modal';
import { TracesPreview } from './traces-preview';

interface InmobiliariaCardProps {
    inmobiliaria: Inmobiliaria;
    onClick?: (inmobiliaria: Inmobiliaria) => void;
}

export function InmobiliariaCard({ inmobiliaria, onClick }: InmobiliariaCardProps) {
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);
    const [isTracesOpen, setIsTracesOpen] = useState(false);

    const handleCardClick = () => {
        onClick?.(inmobiliaria);
    };

    const handleImageClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (inmobiliaria.imagenes.length > 0) {
            setIsGalleryOpen(true);
        }
    };

    const handleTracesClick = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        setIsTracesOpen(true);
    };

    const displayImage = inmobiliaria.logo ||
        (inmobiliaria.imagenes.length > 0 ? inmobiliaria.imagenes[0] : null) ||
        '/placeholder-real-estate.svg';

    return (
        <>
            <div
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer"
                onClick={handleCardClick}
            >
                <div className="relative h-48 w-full group">
                    <Image
                        src={displayImage}
                        alt={`Logo de ${inmobiliaria.nombre}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Overlay para galería */}
                    {inmobiliaria.imagenes.length > 0 && (
                        <div
                            className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                            onClick={handleImageClick}
                        >
                            <div className="text-white text-center">
                                <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <p className="text-sm font-medium">Ver galería</p>
                                <p className="text-xs opacity-75">{inmobiliaria.imagenes.length} imágenes</p>
                            </div>
                        </div>
                    )}

                    {/* Badge de número de imágenes */}
                    {inmobiliaria.imagenes.length > 1 && (
                        <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-full text-xs font-medium">
                            {inmobiliaria.imagenes.length}
                        </div>
                    )}
                </div>

                <div className="p-4">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {inmobiliaria.nombre}
                    </h3>

                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {inmobiliaria.descripcion}
                    </p>

                    <div className="space-y-1 text-sm text-gray-500">
                        <div className="flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="truncate">{inmobiliaria.direccion}</span>
                        </div>

                        {inmobiliaria.telefono !== 'Sin teléfono' && (
                            <div className="flex items-center">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span>{inmobiliaria.telefono}</span>
                            </div>
                        )}

                        {inmobiliaria.email !== 'sin-email@example.com' && (
                            <div className="flex items-center">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span className="truncate">{inmobiliaria.email}</span>
                            </div>
                        )}
                    </div>

                    {inmobiliaria.sitioWeb && (
                        <div className="mt-3">
                            <a
                                href={inmobiliaria.sitioWeb}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                onClick={(e) => e.stopPropagation()}
                            >
                                Visitar sitio web →
                            </a>
                        </div>
                    )}

                    {/* Preview de traces si existen */}
                    {inmobiliaria.traces && inmobiliaria.traces.length > 0 && (
                        <TracesPreview
                            traces={inmobiliaria.traces}
                            onViewAll={handleTracesClick}
                        />
                    )}

                    <div className="mt-3 flex justify-between items-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${inmobiliaria.activa
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                            }`}>
                            {inmobiliaria.activa ? 'Activa' : 'Inactiva'}
                        </span>

                        <div className="flex items-center gap-2">
                            {/* Botón de historial */}
                            {inmobiliaria.traces && inmobiliaria.traces.length > 0 && (
                                <button
                                    onClick={handleTracesClick}
                                    className="flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
                                    title="Ver historial de transacciones"
                                >
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                    {inmobiliaria.traces.length} registros
                                </button>
                            )}

                            <span className="text-xs text-gray-400">
                                {inmobiliaria.imagenes.length} imágenes
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal de galería de imágenes */}
            <ImageGalleryModal
                isOpen={isGalleryOpen}
                onClose={() => setIsGalleryOpen(false)}
                images={inmobiliaria.imagenes}
                propertyName={inmobiliaria.nombre}
            />

            {/* Modal de historial de transacciones */}
            <PropertyTracesModal
                isOpen={isTracesOpen}
                onClose={() => setIsTracesOpen(false)}
                traces={inmobiliaria.traces || []}
                propertyName={inmobiliaria.nombre}
            />
        </>
    );
}
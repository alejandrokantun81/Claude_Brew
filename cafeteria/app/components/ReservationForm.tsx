'use client';

import React, { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';

interface ReservationFormProps {
  onSuccess?: () => void;
}

export function ReservationForm({ onSuccess }: ReservationFormProps) {
  const [fields, setFields] = useState({
    name: '',
    groupSize: '2',
    date: '',
    time: '',
  });
  const [errors, setErrors] = useState<Partial<typeof fields>>({});
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const newErrors: Partial<typeof fields> = {};
    if (!fields.name.trim()) newErrors.name = 'El nombre es requerido.';
    if (!fields.date) newErrors.date = 'Selecciona una fecha.';
    if (!fields.time) newErrors.time = 'Selecciona una hora.';
    return newErrors;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    onSuccess?.();
  }

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <Input
        label="Nombre completo"
        placeholder="Ej. María García"
        value={fields.name}
        onChange={(e) => setFields((f) => ({ ...f, name: e.target.value }))}
        errorMessage={errors.name}
        autoComplete="name"
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="group-size" className="text-sm font-medium text-[#4a4a4a]">
          Tamaño del grupo
        </label>
        <select
          id="group-size"
          value={fields.groupSize}
          onChange={(e) => setFields((f) => ({ ...f, groupSize: e.target.value }))}
          className="h-11 w-full rounded-lg px-4 text-base text-[#0d0d0d] bg-white border-2 border-[#e5e5e5] hover:border-[#8c8c8c] focus:border-[#00a84f] focus:ring-4 focus:ring-[#00a84f]/20 outline-none transition-all duration-200 appearance-none cursor-pointer"
        >
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? 'persona' : 'personas'}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Fecha"
          type="date"
          value={fields.date}
          min={minDate}
          onChange={(e) => setFields((f) => ({ ...f, date: e.target.value }))}
          errorMessage={errors.date}
        />
        <Input
          label="Hora preferida"
          type="time"
          value={fields.time}
          onChange={(e) => setFields((f) => ({ ...f, time: e.target.value }))}
          errorMessage={errors.time}
        />
      </div>

      <p className="text-xs text-[#8c8c8c] -mt-1">
        Horario: Lun–Vie 7:00–22:00 · Sáb–Dom 8:00–23:00. Confirmaremos tu reserva vía WhatsApp.
      </p>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={submitting}
      >
        Confirmar Reserva
      </Button>
    </form>
  );
}

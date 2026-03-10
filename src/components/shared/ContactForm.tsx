import { useState } from 'react';
import { TextInput, Textarea, Paper } from '@mantine/core';
import { Send } from 'lucide-react';
import ButtonPrimary from './ButtonPrimary';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate EmailJS integration
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  if (success) {
    return (
      <Paper shadow="sm" radius="md" p="xl" withBorder className="text-center py-16">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Send size={32} />
        </div>
        <h3 className="text-2xl font-bold text-ink-black mb-2">¡Mensaje enviado!</h3>
        <p className="text-gray-600 mb-6">
          Gracias por contactar con JP Preparation. Nos pondremos en contacto contigo lo antes posible.
        </p>
        <ButtonPrimary onClick={() => setSuccess(false)} variant="outline">
          Enviar otro mensaje
        </ButtonPrimary>
      </Paper>
    );
  }

  return (
    <Paper shadow="sm" radius="md" p="xl" withBorder>
      <h3 className="text-2xl font-bold text-ink-black mb-6">Envíanos un mensaje</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextInput
          label="Nombre completo"
          placeholder="Tu nombre y apellidos"
          required
          name="name"
          classNames={{ input: 'focus:border-fresh-sky' }}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            label="Edad del jugador"
            placeholder="Años"
            required
            type="number"
            min={4}
            max={99}
            name="player_age"
            classNames={{ input: 'focus:border-fresh-sky' }}
          />
          <TextInput
            label="Teléfono"
            placeholder="Tu número de contacto"
            required
            name="phone"
            classNames={{ input: 'focus:border-fresh-sky' }}
          />
        </div>

        <TextInput
          label="Email"
          placeholder="tu@email.com"
          required
          type="email"
          name="email"
          classNames={{ input: 'focus:border-fresh-sky' }}
        />

        <Textarea
          label="Mensaje"
          placeholder="Cuéntanos sobre tu experiencia actual y qué te gustaría mejorar..."
          required
          minRows={4}
          name="message"
          classNames={{ input: 'focus:border-fresh-sky' }}
        />

        <ButtonPrimary 
          type="submit" 
          size="md" 
          fullWidth 
          mt="xl"
          loading={loading}
          leftSection={<Send size={18} />}
        >
          Enviar solicitud
        </ButtonPrimary>
      </form>
    </Paper>
  );
}

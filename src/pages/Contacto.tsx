import ContactForm from '../components/shared/ContactForm';
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook, Twitter } from 'lucide-react';
import Container from '../components/shared/Container';
import Section from '../components/shared/Section';
import PageHero from '../components/shared/PageHero';
import FadeIn from '../components/shared/FadeIn';
import { Button, ActionIcon } from '@mantine/core';

export default function Contacto() {
  return (
    <div>
      <PageHero title="Contacto" description="¿Tienes alguna duda o quieres reservar tu plaza? Escríbenos y te responderemos lo antes posible." />
      
      <Section className="bg-gray-50 min-h-screen">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <FadeIn direction="right">
              <div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
                  <h3 className="text-2xl font-bold text-ink-black mb-6">Información de Contacto</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center shrink-0">
                        <MapPin className="text-fresh-sky" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-ink-black">Ubicación</h4>
                        <p className="text-gray-600">Instalaciones Deportivas Centrales<br />Madrid, España</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center shrink-0">
                        <Phone className="text-fresh-sky" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-ink-black">Teléfono</h4>
                        <p className="text-gray-600">+34 600 000 000</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center shrink-0">
                        <Mail className="text-fresh-sky" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-ink-black">Email</h4>
                        <p className="text-gray-600">info@jppreparation.com</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center shrink-0">
                        <Clock className="text-fresh-sky" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-ink-black">Horario de Atención</h4>
                        <p className="text-gray-600">Lunes a Viernes: 16:00 - 21:00<br />Sábados: 09:00 - 14:00</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-gray-100">
                    <h4 className="font-semibold text-ink-black mb-4">Atención rápida por WhatsApp</h4>
                    <Button 
                      component="a" 
                      href="https://wa.me/34600000000" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      color="teal" 
                      size="md" 
                      leftSection={<MessageCircle size={20} />}
                      fullWidth
                    >
                      Escríbenos por WhatsApp
                    </Button>
                  </div>

                  <div className="mt-8 pt-8 border-t border-gray-100">
                    <h4 className="font-semibold text-ink-black mb-4">Síguenos en Redes Sociales</h4>
                    <div className="flex gap-4">
                      <ActionIcon size="xl" radius="xl" variant="light" color="brand" component="a" href="#" target="_blank">
                        <Instagram size={24} />
                      </ActionIcon>
                      <ActionIcon size="xl" radius="xl" variant="light" color="brand" component="a" href="#" target="_blank">
                        <Facebook size={24} />
                      </ActionIcon>
                      <ActionIcon size="xl" radius="xl" variant="light" color="brand" component="a" href="#" target="_blank">
                        <Twitter size={24} />
                      </ActionIcon>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
              <div>
                <ContactForm />
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>
    </div>
  );
}

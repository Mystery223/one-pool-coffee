import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Calendar, Users, Clock, Mail, Phone, User, CheckCircle, Loader2, CircleDot, MessageCircle } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  phone: string;
  service_type: string;
  table_count: number;
  duration_hours: number;
  party_size: number;
  date: string;
  time: string;
  notes: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  service_type: 'billiard-cafe',
  table_count: 1,
  duration_hours: 2,
  party_size: 2,
  date: '',
  time: '19:00',
  notes: '',
};

const serviceLabels: Record<string, string> = {
  'billiard-cafe': 'Meja Billiard + Kafe (Favorit)',
  'billiard-only': 'Meja Billiard Saja',
  'cafe-only': 'Area Kafe / Nongkrong',
  'event': 'Event / Turnamen Komunitas',
};

function buildWhatsAppUrl(form: FormState) {
  const lines = [
    '*Reservasi One Pool & Coffee*',
    `• Nama: ${form.name}`,
    `• Layanan: ${serviceLabels[form.service_type] || form.service_type}`,
    form.service_type !== 'cafe-only' ? `• Jumlah Meja Billiard: ${form.table_count} Meja` : null,
    form.service_type !== 'cafe-only' ? `• Durasi Main: ${form.duration_hours} Jam` : null,
    `• Jumlah Tamu: ${form.party_size} Orang`,
    `• Tanggal: ${form.date}`,
    `• Jam Kunjungan: ${form.time} WIB`,
    form.phone ? `• No. WhatsApp: ${form.phone}` : null,
    form.email ? `• Email: ${form.email}` : null,
    form.notes ? `• Catatan: ${form.notes}` : null,
    '',
    'Mohon konfirmasi ketersediaan meja. Terima kasih!',
  ].filter(Boolean);

  return `https://wa.me/6281563218948?text=${encodeURIComponent(lines.join('\n'))}`;
}

function ReservationHeader() {
  return (
    <div className="text-center mb-12">
      <h2 className="font-display text-3xl sm:text-5xl text-parchment-100 font-bold">
        Reservasi Meja &amp; Billiard
      </h2>
      <p className="mt-3 text-parchment-200 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
        Pesan meja billiard atau area kafe favorit Anda. Terkoneksi langsung ke WhatsApp untuk konfirmasi instan.
      </p>
    </div>
  );
}

function ReservationSuccess({ form, onReset }: { form: FormState; onReset: () => void }) {
  const waUrl = buildWhatsAppUrl(form);

  return (
    <div className="bg-void-900 border border-gold-500/40 p-8 sm:p-10 text-center rounded shadow-xl max-w-lg mx-auto">
      <CheckCircle className="w-12 h-12 text-gold-400 mx-auto" />
      <h3 className="font-display text-2xl text-parchment-100 font-bold mt-4">
        Reservasi Berhasil Diajukan
      </h3>
      <p className="text-parchment-200 text-sm mt-3 leading-relaxed">
        Data reservasi Anda atas nama <strong className="text-gold-300">{form.name}</strong> untuk tanggal <strong className="text-gold-300">{form.date} ({form.time} WIB)</strong> telah tersimpan.
      </p>
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs tracking-wider uppercase font-semibold rounded shadow transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Konfirmasi via WhatsApp
        </a>
        <button
          onClick={onReset}
          className="px-5 py-3 border border-void-700 hover:border-gold-500/50 text-parchment-200 text-xs tracking-wider uppercase font-semibold rounded transition-colors"
        >
          Reservasi Baru
        </button>
      </div>
    </div>
  );
}

interface FormFieldsProps {
  form: FormState;
  onChange: (key: keyof FormState, val: string | number) => void;
}

function ContactInputs({ form, onChange }: FormFieldsProps) {
  return (
    <>
      <div>
        <label className="text-xs tracking-wider uppercase text-parchment-200 font-semibold mb-2 block">Nama Lengkap *</label>
        <div className="relative">
          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400/80" />
          <input type="text" required value={form.name} onChange={(e) => onChange('name', e.target.value)} placeholder="Nama Lengkap" className="w-full pl-10 pr-4 py-3 bg-void-900 border border-void-700 rounded text-parchment-100 placeholder:text-parchment-400/50 text-base sm:text-sm focus:border-gold-500" />
        </div>
      </div>
      <div>
        <label className="text-xs tracking-wider uppercase text-parchment-200 font-semibold mb-2 block">Nomor WhatsApp *</label>
        <div className="relative">
          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400/80" />
          <input type="tel" required value={form.phone} onChange={(e) => onChange('phone', e.target.value)} placeholder="08xxxxxxxxxx" className="w-full pl-10 pr-4 py-3 bg-void-900 border border-void-700 rounded text-parchment-100 placeholder:text-parchment-400/50 text-base sm:text-sm focus:border-gold-500" />
        </div>
      </div>
      <div>
        <label className="text-xs tracking-wider uppercase text-parchment-200 font-semibold mb-2 block">Email</label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400/80" />
          <input type="email" value={form.email} onChange={(e) => onChange('email', e.target.value)} placeholder="email@contoh.com" className="w-full pl-10 pr-4 py-3 bg-void-900 border border-void-700 rounded text-parchment-100 placeholder:text-parchment-400/50 text-base sm:text-sm focus:border-gold-500" />
        </div>
      </div>
      <div>
        <label className="text-xs tracking-wider uppercase text-parchment-200 font-semibold mb-2 block">Jumlah Tamu</label>
        <div className="relative">
          <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400/80" />
          <select value={form.party_size} onChange={(e) => onChange('party_size', parseInt(e.target.value))} className="w-full pl-10 pr-4 py-3 bg-void-900 border border-void-700 rounded text-parchment-100 text-base sm:text-sm focus:border-gold-500">
            {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => <option key={n} value={n} className="bg-void-950 text-parchment-100">{n} Orang</option>)}
          </select>
        </div>
      </div>
    </>
  );
}

function BilliardOptions({ form, onChange }: FormFieldsProps) {
  const isBilliard = form.service_type !== 'cafe-only';

  return (
    <>
      <div className={isBilliard ? 'sm:col-span-2' : ''}>
        <label className="text-xs tracking-wider uppercase text-parchment-200 font-semibold mb-2 block">Pilihan Layanan</label>
        <div className="relative">
          <CircleDot className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400/80" />
          <select value={form.service_type} onChange={(e) => onChange('service_type', e.target.value)} className="w-full pl-10 pr-4 py-3 bg-void-900 border border-void-700 rounded text-parchment-100 text-base sm:text-sm focus:border-gold-500">
            {Object.entries(serviceLabels).map(([val, label]) => (
              <option key={val} value={val} className="bg-void-950 text-parchment-100">{label}</option>
            ))}
          </select>
        </div>
      </div>
      {isBilliard && (
        <>
          <div>
            <label className="text-xs tracking-wider uppercase text-parchment-200 font-semibold mb-2 block">Jumlah Meja Billiard</label>
            <select value={form.table_count} onChange={(e) => onChange('table_count', parseInt(e.target.value))} className="w-full px-4 py-3 bg-void-900 border border-void-700 rounded text-parchment-100 text-base sm:text-sm focus:border-gold-500">
              {[1, 2, 3, 4].map((n) => <option key={n} value={n} className="bg-void-950 text-parchment-100">{n} Meja</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs tracking-wider uppercase text-parchment-200 font-semibold mb-2 block">Durasi Main Billiard</label>
            <select value={form.duration_hours} onChange={(e) => onChange('duration_hours', parseInt(e.target.value))} className="w-full px-4 py-3 bg-void-900 border border-void-700 rounded text-parchment-100 text-base sm:text-sm focus:border-gold-500">
              {[1, 2, 3, 4, 5].map((h) => <option key={h} value={h} className="bg-void-950 text-parchment-100">{h} Jam</option>)}
            </select>
          </div>
        </>
      )}
    </>
  );
}

function ScheduleInputs({ form, onChange }: FormFieldsProps) {
  const times = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

  return (
    <>
      <div>
        <label className="text-xs tracking-wider uppercase text-parchment-200 font-semibold mb-2 block">Tanggal Kunjungan *</label>
        <div className="relative">
          <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400/80" />
          <input type="date" required value={form.date} onChange={(e) => onChange('date', e.target.value)} className="w-full pl-10 pr-4 py-3 bg-void-900 border border-void-700 rounded text-parchment-100 text-base sm:text-sm focus:border-gold-500" />
        </div>
      </div>
      <div>
        <label className="text-xs tracking-wider uppercase text-parchment-200 font-semibold mb-2 block">Jam Kunjungan</label>
        <div className="relative">
          <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400/80" />
          <select value={form.time} onChange={(e) => onChange('time', e.target.value)} className="w-full pl-10 pr-4 py-3 bg-void-900 border border-void-700 rounded text-parchment-100 text-base sm:text-sm focus:border-gold-500">
            {times.map((t) => <option key={t} value={t} className="bg-void-950 text-parchment-100">{t} WIB</option>)}
          </select>
        </div>
      </div>
    </>
  );
}

function ReservationNotes({ notes, onChange }: { notes: string; onChange: (val: string) => void }) {
  return (
    <div>
      <label className="text-xs tracking-wider uppercase text-parchment-200 font-semibold mb-2 block">Catatan Khusus (Opsional)</label>
      <textarea rows={3} value={notes} onChange={(e) => onChange(e.target.value)} placeholder="Contoh: Meja billiard sudut, request stick khusus, paket kopi..." className="w-full px-4 py-3 bg-void-900 border border-void-700 rounded text-parchment-100 placeholder:text-parchment-400/50 text-base sm:text-sm focus:border-gold-500 resize-none" />
    </div>
  );
}

function ReservationForm({ form, status, errorMsg, onChange, onSubmit }: {
  form: FormState;
  status: string;
  errorMsg: string;
  onChange: (key: keyof FormState, val: string | number) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="bg-void-950 border border-void-800 p-6 sm:p-10 rounded shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <ContactInputs form={form} onChange={onChange} />
        <BilliardOptions form={form} onChange={onChange} />
        <ScheduleInputs form={form} onChange={onChange} />
      </div>
      <ReservationNotes notes={form.notes} onChange={(val) => onChange('notes', val)} />
      {status === 'error' && <p className="text-red-400 text-xs text-center font-medium">{errorMsg}</p>}
      <div className="text-center pt-2">
        <button type="submit" disabled={status === 'loading'} className="w-full sm:w-auto px-8 py-3.5 bg-gold-500 text-void-950 text-xs tracking-wider uppercase font-semibold rounded hover:bg-gold-400 transition-colors flex items-center justify-center gap-2 mx-auto shadow-lg shadow-gold-500/10">
          {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <MessageCircle className="w-4 h-4" />}
          Kirim &amp; Hubungkan ke WhatsApp
        </button>
      </div>
    </form>
  );
}

async function persistReservation(form: FormState) {
  const metaNotes = [
    `[Layanan: ${serviceLabels[form.service_type] || form.service_type}]`,
    form.service_type !== 'cafe-only' ? `[Meja Billiard: ${form.table_count} Meja, ${form.duration_hours} Jam]` : null,
    form.notes || null,
  ].filter(Boolean).join(' ');

  try {
    await supabase.from('reservations').insert({
      name: form.name,
      email: form.email || `${form.phone.replace(/[^0-9]/g, '')}@whatsapp.user`,
      phone: form.phone,
      date: form.date,
      time: form.time,
      party_size: form.party_size,
      notes: metaNotes,
    });
  } catch {
    // Continue even if database is offline so WhatsApp redirect always works
  }
}

function useReservation() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submittedForm, setSubmittedForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (key: keyof FormState, val: string | number) => {
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date) {
      setStatus('error');
      setErrorMsg('Mohon lengkapi nama lengkap, nomor WhatsApp, dan tanggal kunjungan.');
      return;
    }
    setStatus('loading');
    await persistReservation(form);
    const waUrl = buildWhatsAppUrl(form);
    window.open(waUrl, '_blank');
    setSubmittedForm(form);
    setStatus('success');
    setForm(initialForm);
  };

  return { form, submittedForm, status, errorMsg, handleChange, handleSubmit, reset: () => setStatus('idle') };
}

export default function Reservation() {
  const { form, submittedForm, status, errorMsg, handleChange, handleSubmit, reset } = useReservation();

  return (
    <section id="reservation" className="py-16 sm:py-24 lg:py-28 bg-void-950 border-t border-void-800/80">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <ReservationHeader />
        {status === 'success' ? (
          <ReservationSuccess form={submittedForm} onReset={reset} />
        ) : (
          <ReservationForm form={form} status={status} errorMsg={errorMsg} onChange={handleChange} onSubmit={handleSubmit} />
        )}
      </div>
    </section>
  );
}
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './Form.css';
import api from '../api';
import { toast } from 'react-toastify';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  reason: z.string().min(10, 'Please add at least 10 characters'),
  preferredDate: z.date(),
  preferredTime: z.string().min(1, 'Select a time'),
});

type FormValues = z.infer<typeof schema>;

const formatDate = (date: Date) => date.toISOString().split('T')[0];

const ConnectForm = () => {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
    watch,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { preferredDate: undefined },
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      await api.post('/requests', {
        ...values,
        preferredDate: formatDate(values.preferredDate),
      });
      toast.success('Request submitted! We will email you after review.');
      reset();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Could not submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card form-card" id="connect-form">
      <div className="form-header">
        <div>
          <p className="eyebrow">Request a connection</p>
          <h2>Tell us how the CEO can help</h2>
          <p className="subtitle">Every field has smart validation with custom errors.</p>
        </div>
      </div>

      <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
        <div className="field">
          <label>Name</label>
          <input placeholder="Your full name" {...register('name')} />
          {errors.name && <span className="error">{errors.name.message}</span>}
        </div>

        <div className="field">
          <label>Email</label>
          <input placeholder="you@example.com" {...register('email')} />
          {errors.email && <span className="error">{errors.email.message}</span>}
        </div>

        <div className="field full">
          <label>Reason to connect</label>
          <textarea rows={4} placeholder="Share context, agenda, or key question" {...register('reason')} />
          {errors.reason && <span className="error">{errors.reason.message}</span>}
        </div>

        <div className="field">
          <label>Preferred date</label>
          <DatePicker
            selected={watch('preferredDate')}
            onChange={(date) => setValue('preferredDate', date as Date)}
            minDate={new Date()}
            placeholderText="Pick a date"
            className="input-like"
          />
          {errors.preferredDate && <span className="error">{errors.preferredDate.message as string}</span>}
        </div>

        <div className="field">
          <label>Preferred time</label>
          <input type="time" {...register('preferredTime')} />
          {errors.preferredTime && <span className="error">{errors.preferredTime.message}</span>}
        </div>

        <div className="actions">
          <button className="primary" type="submit" disabled={submitting}>
            {submitting ? 'Sending...' : 'Submit request'}
          </button>
          <p className="hint">You will receive an email when the CEO responds.</p>
        </div>
      </form>
    </section>
  );
};

export default ConnectForm;


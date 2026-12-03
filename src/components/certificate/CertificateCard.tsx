import { useState } from 'react';
import { Award } from 'lucide-react';
import { issuedDate, type CertificateData } from '../../services/certificateData';

/**
 * Vista previa fiel de la constancia (misma composición que el PDF) y su descarga.
 * El PDF se genera bajo demanda para no cargar jsPDF hasta que hace falta.
 */
export function CertificateCard({ data, file }: { data: CertificateData; file: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const download = async () => {
    setBusy(true);
    setError('');
    try {
      const c = await import('../../services/certificate');
      c.downloadCertificate(data, file);
    } catch {
      setError('No se pudo generar la constancia. Vuelve a intentarlo.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="cert" aria-labelledby="cert-title">
      <figure className="cert-sheet" aria-label="Vista previa de la constancia">
        <span className="cert-bar" aria-hidden="true" />
        <p className="cert-org">Cyber Crisis RD · PUCMM · Ciberinteligencia · Grupo 2</p>
        <p className="cert-heading">Constancia de finalización</p>
        <p className="cert-small">Se deja constancia de que</p>
        <p className="cert-name">{data.alias.trim() || 'Participante'}</p>
        <p className="cert-small">completó el escenario</p>
        <p className="cert-scenario">{data.scenario}</p>
        <dl className="cert-boxes">
          <div>
            <dt>Resultado</dt>
            <dd>{data.result}</dd>
          </div>
          <div>
            <dt>Puntuación</dt>
            <dd>{data.score}</dd>
          </div>
          <div>
            <dt>Fecha</dt>
            <dd>{issuedDate(data.issuedAt)}</dd>
          </div>
        </dl>
        <p className="cert-code">
          <code>{data.code}</code> código de verificación
        </p>
      </figure>
      <div className="cert-side">
        <h2 id="cert-title">Tu constancia está lista</h2>
        <p>
          Lleva tu nombre, el resultado y un código que se puede reproducir repitiendo la misma ruta. Es una
          constancia educativa de participación, no una certificación.
        </p>
        <button className="primary" onClick={download} disabled={busy}>
          <Award size={18} /> {busy ? 'Generando…' : 'Descargar constancia (PDF)'}
        </button>
        {error && (
          <p role="alert" className="small">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}

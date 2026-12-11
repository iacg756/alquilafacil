import { Helmet } from 'react-helmet-async';

interface Props { titulo: string; descripcion: string; privado?: boolean }

export default function SEO({ titulo, descripcion, privado = false }: Props) {
  const nombre = `${titulo} | AlquilaFácil`;
  return (
    <Helmet>
      <title>{nombre}</title>
      <meta name="description" content={descripcion} />
      <meta property="og:title" content={nombre} />
      <meta property="og:description" content={descripcion} />
      <meta property="og:type" content="website" />
      {privado && <meta name="robots" content="noindex,nofollow" />}
    </Helmet>
  );
}

// Menu do topo e rodapé, montados a partir de src/cliente.ts.
// Os links do menu só aparecem se a seção correspondente existir.
import { getPermalink } from './utils/permalinks';
import { cliente, linkWhatsapp, linkTelefone } from './cliente';

const ano = new Date().getFullYear();

const secoes = [
  { text: 'Serviços', href: getPermalink('/#servicos'), mostrar: cliente.servicos.lista.length > 0 },
  { text: 'Sobre', href: getPermalink('/#sobre'), mostrar: Boolean(cliente.sobre.texto) },
  { text: 'Depoimentos', href: getPermalink('/#depoimentos'), mostrar: cliente.depoimentos.lista.length > 0 },
  { text: 'Dúvidas', href: getPermalink('/#duvidas'), mostrar: cliente.perguntas.length > 0 },
  { text: 'Contato', href: getPermalink('/#contato'), mostrar: true },
];

export const headerData = {
  links: secoes.filter((s) => s.mostrar).map(({ text, href }) => ({ text, href })),
  actions: linkWhatsapp
    ? [
        {
          variant: 'primary' as const,
          text: 'WhatsApp',
          href: linkWhatsapp,
          target: '_blank',
          icon: 'tabler:brand-whatsapp',
        },
      ]
    : [],
};

const { contato, redesSociais } = cliente;

export const footerData = {
  links: [
    {
      title: 'Contato',
      links: [
        linkWhatsapp && { text: 'WhatsApp', href: linkWhatsapp },
        contato.telefone && { text: contato.telefone, href: linkTelefone },
        contato.email && { text: contato.email, href: `mailto:${contato.email}` },
        contato.endereco && {
          text: contato.endereco,
          href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contato.endereco)}`,
        },
      ].filter((l): l is { text: string; href: string } => Boolean(l)),
    },
    {
      title: 'Horário',
      links: contato.horario.map((linha) => ({ text: linha })),
    },
  ].filter((coluna) => coluna.links.length > 0),
  secondaryLinks: [{ text: 'Política de privacidade', href: getPermalink('/privacidade') }],
  socialLinks: [
    redesSociais.instagram && { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: redesSociais.instagram },
    redesSociais.facebook && { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: redesSociais.facebook },
    redesSociais.tiktok && { ariaLabel: 'TikTok', icon: 'tabler:brand-tiktok', href: redesSociais.tiktok },
    redesSociais.youtube && { ariaLabel: 'YouTube', icon: 'tabler:brand-youtube', href: redesSociais.youtube },
    linkWhatsapp && { ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: linkWhatsapp },
  ].filter((l): l is { ariaLabel: string; icon: string; href: string } => Boolean(l)),
  footNote: `© ${ano} ${cliente.nome} · Todos os direitos reservados.`,
};

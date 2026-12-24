/**
 * Configuração do Tailwind usada SÓ para a aba "Posts de Evolução" do index.html.
 *
 * - important: todas as classes ficam restritas ao contêiner #view-posts, então
 *   não interferem no estilo da ficha de bioimpedância.
 * - preflight desligado: o reset global do Tailwind desformataria a ficha.
 *   O reset necessário está em tools/posts.input.css, também restrito a #view-posts.
 *
 * Para regenerar o posts.css (só é preciso se mudar classes Tailwind no index.html),
 * rode na pasta do projeto:
 *   npx --yes tailwindcss@3.4.19 -c tools/tailwind.config.js -i tools/posts.input.css -o posts.css --minify
 */
module.exports = {
  important: '#view-posts',
  corePlugins: { preflight: false },
  content: ['./index.html'],
  theme: { extend: {} },
  plugins: []
};

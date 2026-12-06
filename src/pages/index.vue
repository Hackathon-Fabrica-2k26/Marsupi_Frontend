<script setup lang="ts">
  import simbolo from '@/assets/landing/simbolo.svg'
  import familiaConcluido from '@/assets/landing/telas/familia-concluido.webp'
  import familiaConsentimento from '@/assets/landing/telas/familia-consentimento.webp'
  import familiaEnvio from '@/assets/landing/telas/familia-envio.webp'
  import TelasProduto from '@/components/landing/TelasProduto.vue'
  import { vReveal } from '@/directives/reveal'
  import '@/styles/landing.css'

  definePage({
    meta: {
      layout: false,
      public: true,
    },
  })

  // Para onde levam os botões de entrar: o próprio painel.
  const APP_URL = '/login'

  const links = [
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'Recursos', href: '#recursos' },
    { label: 'Privacidade', href: '#privacidade' },
  ]

  const passos = [
    {
      titulo: 'Cadastre a turma',
      texto: 'Uma foto da lista de chamada basta. Você confere os nomes antes de confirmar.',
    },
    {
      titulo: 'Envie a atividade',
      texto: 'Em PDF, DOCX ou foto. O título e o texto saem do próprio arquivo.',
    },
    {
      titulo: 'Aprove as versões',
      texto: 'Uma por habilidade a reforçar, e o formato adaptado para quem tem perfil de apoio.',
    },
    {
      titulo: 'Fotografe os trabalhos',
      texto: 'Cada estudante recebe um relatório com pontos fortes e próximos passos.',
    },
  ]

  const habilidades = [
    { nome: 'Interpretar enunciados', total: 6 },
    { nome: 'Comparar frações', total: 4 },
    { nome: 'Escrita de palavras', total: 3 },
    { nome: 'Contagem e sequência', total: 1 },
  ]
  const maxHabilidade = 13

  const cuidados = [
    {
      titulo: 'Consentimento por link',
      texto:
        'O responsável autoriza o uso pedagógico com IA e pode revogar quando quiser. Ao revogar, os dados de IA são excluídos.',
    },
    {
      titulo: 'Laudo lido e apagado',
      texto:
        'Do laudo enviado pela família, o Marsupi lê só necessidades, adaptações e validade. O arquivo é apagado assim que ela confirma.',
    },
    {
      titulo: 'Codinome para a IA',
      texto:
        'A IA recebe o codinome e o contexto da aula. Nomes e dados de estudantes e responsáveis ficam de fora.',
    },
  ]

  const telasFamilia = [
    {
      titulo: 'Antes de começar',
      legenda: 'Pelo link, o responsável lê o que será feito com o laudo e só segue se concordar.',
      imagem: familiaConsentimento,
      alt: 'Tela Antes de começar, com os três compromissos sobre o laudo e a caixa de concordância para o responsável.',
    },
    {
      titulo: 'Envio do laudo',
      legenda: 'O responsável envia o arquivo em PDF ou imagem, por conexão segura.',
      imagem: familiaEnvio,
      alt: 'Tela Envie o laudo da Alice, com área para arrastar o arquivo e o envio de laudo-alice.pdf em andamento.',
    },
    {
      titulo: 'Tudo certo',
      legenda:
        'Depois da confirmação, o arquivo é apagado e a família vê a data e a hora da exclusão.',
      imagem: familiaConcluido,
      alt: 'Tela Tudo certo! Obrigado, informando que o arquivo foi excluído em 24/10/2026 às 14:32.',
    },
  ]
</script>

<template>
  <div class="landing min-h-screen bg-creme">
    <!-- Navegação -->
    <header class="sticky top-0 z-40 border-b border-linha bg-creme">
      <nav
        class="mx-auto grid h-[76px] max-w-[1248px] grid-cols-[1fr_auto] items-center px-6 md:grid-cols-[1fr_auto_1fr]"
      >
        <a class="flex items-center gap-3 justify-self-start" href="#">
          <img alt="" class="-ml-[7px] size-10" :src="simbolo">
          <span class="text-[20px] font-medium text-noite">Marsupi</span>
        </a>

        <ul class="hidden items-center gap-8 md:flex">
          <li v-for="link in links" :key="link.href">
            <a class="link" :href="link.href">{{ link.label }}</a>
          </li>
        </ul>

        <a class="btn-primario h-11 justify-self-end px-5 text-[14px]" :href="APP_URL">Entrar</a>
      </nav>
    </header>

    <main>
      <!-- Hero -->
      <section class="mx-auto max-w-[1248px] px-6 pt-[82px] pb-[120px]">
        <div class="text-center">
          <p
            v-reveal
            class="text-[12px] font-medium tracking-[0.08em] text-floresta-texto uppercase"
          >
            Cuidando de quem cuida
          </p>

          <h1
            v-reveal="80"
            class="mx-auto mt-6 max-w-[880px] text-[44px] leading-[1.05] font-medium tracking-[-0.02em] text-noite md:text-[64px]"
          >
            Uma atividade. Uma versão para cada necessidade da turma.
          </h1>

          <p
            v-reveal="160"
            class="mx-auto mt-8 max-w-[600px] text-[18px] leading-[29px] text-texto-suave"
          >
            Envie a atividade que você já usa. O Marsupi agrupa os estudantes pela habilidade a
            reforçar e prepara as versões. Você revisa, aprova e imprime.
          </p>

          <div v-reveal="240" class="mt-[30px] flex flex-wrap justify-center gap-3">
            <a class="btn-primario h-[52px] px-[26px] text-[15px]" :href="APP_URL">Começar agora</a>

            <a
              class="btn-secundario h-[52px] px-[27px] text-[15px]"
              href="#como-funciona"
            >Ver como funciona</a>
          </div>
        </div>
      </section>

      <!-- Como funciona -->
      <section id="como-funciona" class="border-t border-linha">
        <div class="mx-auto max-w-[1248px] px-6 pt-[112px] pb-[112px]">
          <div v-reveal class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p class="text-[12px] tracking-[0.08em] text-floresta-texto uppercase">
                Como funciona
              </p>

              <h2
                class="mt-3 max-w-[580px] text-[40px] leading-[48px] tracking-[-0.01em] text-noite"
              >
                Você começa pelo material que já tem.
              </h2>
            </div>

            <p class="max-w-[400px] pb-0.5 text-[15px] leading-6 text-texto-suave">
              A lista de chamada, a atividade impressa e os trabalhos corrigidos. O resto, o Marsupi
              organiza.
            </p>
          </div>

          <ol class="mt-[52px] grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <li
              v-for="(passo, i) in passos"
              :key="passo.titulo"
              v-reveal="i * 90"
              class="border-t border-noite pt-7"
            >
              <span class="text-[13px] text-floresta-texto">{{ i + 1 }}</span>
              <h3 class="mt-3 text-[19px] leading-6 font-medium text-noite">{{ passo.titulo }}</h3>
              <p class="mt-3 text-[15px] leading-[22.5px] text-texto-suave">{{ passo.texto }}</p>
            </li>
          </ol>
        </div>
      </section>

      <!-- Telas do produto -->
      <TelasProduto />

      <!-- Recursos -->
      <section id="recursos" class="border-t border-linha bg-white">
        <div class="mx-auto max-w-[1248px] px-6 pt-[96px] pb-[97px]">
          <!-- Relatórios -->
          <div class="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_657px] lg:gap-[72px]">
            <div v-reveal>
              <p class="text-[12px] tracking-[0.08em] text-floresta-texto uppercase">Relatórios</p>

              <h2
                class="mt-3 max-w-[400px] text-[34px] leading-[41px] font-medium tracking-[-0.01em] text-noite"
              >
                Um retrato de cada estudante, a partir dos trabalhos.
              </h2>

              <p class="mt-4 max-w-[470px] text-[16px] leading-6 text-texto-suave">
                O Marsupi lê o nome escrito em cada folha. Quando não tem certeza, pergunta a você
                de quem é o trabalho antes de gerar o relatório.
              </p>
            </div>

            <div v-reveal="120" class="rounded-xl border border-linha bg-creme p-6">
              <div class="flex items-baseline justify-between gap-4">
                <h3 class="text-[17px] text-noite">Relatório do trabalho</h3>
                <span class="text-[12px] text-texto-suave">Problemas com frações</span>
              </div>

              <div class="mt-5 grid gap-3 sm:grid-cols-2">
                <div class="rounded-[10px] border border-linha bg-white px-4 py-4">
                  <p class="text-[12px] font-medium text-floresta">Pontos fortes</p>

                  <ul class="mt-2 space-y-1.5 text-[14px] leading-5 text-noite">
                    <li>Representa frações com desenhos</li>
                    <li>Organiza bem os cálculos</li>
                  </ul>
                </div>

                <div class="rounded-[10px] border border-linha bg-white px-4 py-4">
                  <p class="text-[12px] font-medium text-terra">Habilidades a reforçar</p>

                  <ul class="mt-2 space-y-1.5 text-[14px] leading-5 text-noite">
                    <li>Interpretar enunciados longos</li>
                    <li>Comparar frações</li>
                  </ul>
                </div>
              </div>

              <div class="mt-4 rounded-[10px] border border-linha bg-white px-4 py-4">
                <p class="text-[12px] font-medium text-floresta">Sugestão para a aula</p>

                <p class="mt-2 text-[14px] leading-5 text-noite">
                  Ler o problema em voz alta e sublinhar a pergunta antes de resolver.
                </p>
              </div>
            </div>
          </div>

          <!-- Acompanhamento -->
          <div class="mt-24 grid items-center gap-12 lg:grid-cols-[657px_minmax(0,1fr)] lg:gap-16">
            <div v-reveal class="order-2 rounded-xl border border-linha bg-creme p-6 lg:order-1">
              <div class="flex items-baseline justify-between gap-4">
                <h3 class="text-[17px] text-noite">Habilidades da turma</h3>
                <span class="text-[12px] text-texto-suave">Estudantes em reforço</span>
              </div>

              <ul class="mt-3 space-y-[13px]">
                <li
                  v-for="(h, i) in habilidades"
                  :key="h.nome"
                  class="grid grid-cols-[180px_1fr_25px] items-center gap-4"
                >
                  <span class="text-[14px] leading-[22px] text-noite">{{ h.nome }}</span>

                  <span class="h-1.5 overflow-hidden rounded-full bg-[#e6eee8]">
                    <span
                      class="barra block h-full rounded-full bg-floresta"
                      :style="{
                        width: `${(h.total / maxHabilidade) * 100}%`,
                        '--barra-delay': `${i * 90}ms`,
                      }"
                    />
                  </span>

                  <span class="text-right text-[13px] text-texto-suave">{{ h.total }}</span>
                </li>
              </ul>
            </div>

            <div v-reveal="120" class="order-1 lg:order-2">
              <p class="text-[12px] tracking-[0.08em] text-floresta-texto uppercase">
                Acompanhamento
              </p>

              <h2
                class="mt-3 text-[33px] leading-[41px] font-medium tracking-[-0.01em] text-noite lg:whitespace-nowrap"
              >
                A turma inteira em uma tela.
              </h2>

              <p class="mt-4 max-w-[480px] text-[16px] leading-6 text-texto-suave">
                Uma habilidade entra em reforço quando aparece em pelo menos dois trabalhos. As
                próximas versões de atividade já levam isso em conta.
              </p>
            </div>
          </div>

          <p v-reveal class="mt-[100px] text-[13px] text-texto-suave">
            Telas ilustrativas, com dados de exemplo.
          </p>
        </div>
      </section>

      <!-- Privacidade -->
      <section id="privacidade" class="bg-noite">
        <div
          class="mx-auto grid max-w-[1248px] gap-12 px-6 pt-[113px] pb-[112px] lg:grid-cols-[minmax(0,1fr)_634px] lg:gap-16"
        >
          <div v-reveal>
            <p class="text-[11px] font-medium tracking-[0.08em] text-sol uppercase">
              Privacidade e família
            </p>

            <h2
              class="mt-3 max-w-[480px] text-[40px] leading-[48px] font-medium tracking-[-0.01em] text-white"
            >
              Dados de crianças pedem outro cuidado.
            </h2>

            <p class="mt-4 max-w-[500px] text-[15px] leading-6 text-[#d4ddd7]">
              A família participa das decisões, e a IA recebe só o necessário para ajudar na aula.
            </p>
          </div>

          <ul class="border-t border-white/15">
            <li
              v-for="(item, i) in cuidados"
              :key="item.titulo"
              v-reveal="i * 100"
              class="border-b border-white/15 py-6"
            >
              <h3 class="text-[17px] font-medium text-white">{{ item.titulo }}</h3>
              <p class="mt-1 text-[15px] leading-[22.5px] text-[#d4ddd7]">{{ item.texto }}</p>
            </li>
          </ul>

          <div class="lg:col-span-2 lg:mt-8">
            <p v-reveal class="text-[11px] font-medium tracking-[0.08em] text-sol uppercase">
              O que a família vê
            </p>

            <div class="mt-5 grid gap-6 md:grid-cols-3">
              <figure v-for="(tela, i) in telasFamilia" :key="tela.legenda" v-reveal="i * 120">
                <div class="overflow-hidden rounded-xl bg-white/5 p-2 ring-1 ring-white/10">
                  <img
                    :alt="tela.alt"
                    class="block h-auto w-full rounded-lg"
                    decoding="async"
                    height="706"
                    loading="lazy"
                    :src="tela.imagem"
                    width="720"
                  >
                </div>

                <figcaption class="mt-4 text-[15px] leading-[22.5px] text-[#d4ddd7]">
                  <span class="font-medium text-white">{{ tela.titulo }}.</span>
                  {{ tela.legenda }}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <!-- Princípio -->
      <section class="mx-auto max-w-[1248px] px-6 pt-[116px]">
        <div v-reveal class="grid gap-6 lg:grid-cols-[304px_minmax(0,1fr)] lg:gap-0">
          <p class="pt-1 text-[12px] tracking-[0.08em] text-floresta-texto uppercase">
            Nosso princípio
          </p>

          <div>
            <p class="max-w-[820px] text-[31px] leading-[44px] text-noite">
              O professor decide; a IA apoia. O Marsupi não emite laudos nem diagnósticos. Ele fala
              de necessidades pedagógicas e de próximos passos para a aula.
            </p>

            <p
              class="mt-7 max-w-[590px] border-l-2 border-sol pl-4 text-[13px] leading-[21px] text-texto-suave"
            >
              Os relatórios têm finalidade estritamente pedagógica. Sinais atípicos persistentes
              devem ser encaminhados à coordenação pedagógica e a profissionais de saúde.
            </p>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="mx-auto max-w-[1248px] px-6 pt-[112px] pb-[112px]">
        <div
          v-reveal
          class="flex flex-col items-start justify-between gap-8 rounded-xl bg-floresta px-8 py-14 md:flex-row md:items-center md:px-[72px] md:py-[78px]"
        >
          <div>
            <h2
              class="text-[32px] leading-tight font-semibold tracking-[-0.025em] text-white md:text-[39px]"
            >
              Comece pela próxima atividade.
            </h2>

            <p class="mt-2 text-[16px] text-[#dbe7df]">
              Entre com sua matrícula, cadastre a turma e envie o primeiro arquivo.
            </p>
          </div>

          <a class="btn-claro h-14 shrink-0 px-7 text-[15px]" :href="APP_URL">Entrar no Marsupi</a>
        </div>
      </section>
    </main>

    <!-- Rodapé -->
    <footer class="border-t border-linha">
      <div
        class="mx-auto flex max-w-[1248px] flex-col gap-6 px-6 py-10 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center"
      >
        <a class="flex items-center gap-2.5 justify-self-start" href="#">
          <img alt="" class="-ml-1 size-6" :src="simbolo">
          <span class="text-[16px] font-medium text-noite">Marsupi</span>
        </a>

        <ul class="flex gap-8">
          <li v-for="link in links" :key="link.href">
            <a class="link" :href="link.href">{{ link.label }}</a>
          </li>
        </ul>

        <p class="text-[13px] text-texto-suave md:justify-self-end md:text-right">
          Hackathon Fábrica de Software 2026 · IFC Araquari
        </p>
      </div>
    </footer>
  </div>
</template>

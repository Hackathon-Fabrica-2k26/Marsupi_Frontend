<script setup lang="ts">
  import { ref } from 'vue'
  import conferirNomes from '@/assets/landing/telas/conferir-nomes.webp'
  import criarAtividade from '@/assets/landing/telas/criar-atividade.webp'
  import detalhesAluno from '@/assets/landing/telas/detalhes-aluno.webp'
  import enviarTrabalhos from '@/assets/landing/telas/enviar-trabalhos.webp'
  import inicio from '@/assets/landing/telas/inicio.webp'
  import novaTurma from '@/assets/landing/telas/nova-turma.webp'
  import paginaTurma from '@/assets/landing/telas/pagina-turma.webp'
  import perfil from '@/assets/landing/telas/perfil.webp'
  import { vReveal } from '@/directives/reveal'

  const telas = [
    {
      titulo: 'Suas turmas',
      texto: 'Todas as turmas num lugar só, com turno e número de estudantes.',
      imagem: inicio,
      alt: 'Tela inicial com as turmas 1º ano A, 2º ano B e 3º ano A, cada uma com turno, número de estudantes e botão Acessar turma.',
    },
    {
      titulo: 'Turma nova pela foto da chamada',
      texto: 'Envie a lista e a IA encontra os nomes. Você confere antes de salvar.',
      imagem: novaTurma,
      alt: 'Formulário Nova turma com nome, ano letivo, turno e a foto da chamada já enviada.',
    },
    {
      titulo: 'Conferir os nomes',
      texto: 'Os nomes reconhecidos ao lado da foto. O que gerou dúvida vem destacado.',
      imagem: conferirNomes,
      alt: 'Tela Confira os nomes reconhecidos com 8 nomes encontrados, dois marcados para conferir, ao lado da foto da chamada.',
    },
    {
      titulo: 'Página da turma',
      texto: 'Estudantes, atividades e registros da turma, separados por abas.',
      imagem: paginaTurma,
      alt: 'Página do 1º ano A com abas Estudantes, Atividades e Registros e o botão Adicionar foto.',
    },
    {
      titulo: 'Criar atividade',
      texto: 'Envie PDF, DOCX ou foto. Nome e descrição saem do próprio arquivo.',
      imagem: criarAtividade,
      alt: 'Janela Criar atividade com área para arrastar o arquivo e campos de nome e descrição preenchidos automaticamente.',
    },
    {
      titulo: 'Enviar os trabalhos',
      texto: 'Vários arquivos de uma vez. A IA identifica de quem é cada trabalho.',
      imagem: enviarTrabalhos,
      alt: 'Janela Enviar atividades com três arquivos enviados e concluídos.',
    },
    {
      titulo: 'Detalhes do estudante',
      texto: 'Pontos de atenção, acompanhamento e os relatórios de cada atividade.',
      imagem: detalhesAluno,
      alt: 'Painel Detalhes do aluno de Alice Santos com pontos de atenção, acompanhamento e atividades com relatório disponível.',
    },
    {
      titulo: 'Perfil da professora',
      texto: 'Turmas, atividades criadas e trabalhos analisados, num resumo só.',
      imagem: perfil,
      alt: 'Perfil da professora com totais de turmas, atividades e trabalhos analisados e a lista de turmas.',
    },
  ]

  const ativa = ref(0)
  const abas = ref<HTMLButtonElement[]>([])

  function mover (delta: number) {
    ativa.value = (ativa.value + delta + telas.length) % telas.length
    abas.value[ativa.value]?.focus()
  }
</script>

<template>
  <section id="telas" class="border-t border-linha">
    <div class="mx-auto max-w-[1248px] px-6 pt-[112px] pb-[120px]">
      <div v-reveal class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p class="text-[12px] tracking-[0.08em] text-floresta-texto uppercase">
            Por dentro do Marsupi
          </p>

          <h2 class="mt-3 max-w-[580px] text-[40px] leading-[48px] tracking-[-0.01em] text-noite">
            Do cadastro ao relatório, em poucas telas.
          </h2>
        </div>

        <p class="max-w-[400px] pb-0.5 text-[15px] leading-6 text-texto-suave">
          Feito para caber entre uma aula e outra. Cada passo mostra o que a IA fez e espera a sua
          confirmação.
        </p>
      </div>

      <div v-reveal="120" class="mt-[52px] grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-12">
        <div
          aria-label="Telas do Marsupi"
          aria-orientation="vertical"
          class="flex flex-col"
          role="tablist"
          @keydown.down.prevent="mover(1)"
          @keydown.left.prevent="mover(-1)"
          @keydown.right.prevent="mover(1)"
          @keydown.up.prevent="mover(-1)"
        >
          <button
            v-for="(tela, i) in telas"
            :id="`tela-aba-${i}`"
            :key="tela.titulo"
            ref="abas"
            aria-controls="tela-painel"
            :aria-selected="ativa === i"
            class="group grid grid-cols-[28px_1fr] border-l-2 py-4 pr-4 pl-5 text-left transition-colors duration-200"
            :class="
              ativa === i
                ? 'border-floresta bg-white'
                : 'border-linha hover:border-musgo-claro hover:bg-white/60'
            "
            role="tab"
            :tabindex="ativa === i ? 0 : -1"
            type="button"
            @click="ativa = i"
          >
            <span
              class="pt-px text-[13px] transition-colors duration-200"
              :class="ativa === i ? 'text-floresta-texto' : 'text-texto-suave'"
            >{{ String(i + 1).padStart(2, '0') }}</span>

            <span>
              <span
                class="block text-[16px] leading-6 transition-colors duration-200"
                :class="
                  ativa === i ? 'font-medium text-noite' : 'text-texto group-hover:text-noite'
                "
              >{{ tela.titulo }}</span>

              <span
                class="grid transition-[grid-template-rows,opacity] duration-300"
                :class="ativa === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
              >
                <span class="overflow-hidden">
                  <span class="block pt-1 text-[14px] leading-[21px] text-texto-suave">{{
                    tela.texto
                  }}</span>
                </span>
              </span>
            </span>
          </button>
        </div>

        <div
          id="tela-painel"
          :aria-labelledby="`tela-aba-${ativa}`"
          class="self-start rounded-xl border border-linha bg-white p-2"
          role="tabpanel"
        >
          <div class="relative aspect-[1512/982] overflow-hidden rounded-lg bg-creme">
            <img
              v-for="(tela, i) in telas"
              :key="tela.titulo"
              :alt="ativa === i ? tela.alt : ''"
              :aria-hidden="ativa !== i"
              class="absolute inset-0 size-full object-cover transition-opacity duration-300"
              :class="ativa === i ? 'opacity-100' : 'opacity-0'"
              decoding="async"
              height="982"
              :src="tela.imagem"
              width="1512"
            >
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const faqs = [
  {
    question: 'What is a JSON Web Token?',
    answer:
      'A compact, signed format for passing claims between two parties. It has three Base64URL-encoded parts: header, payload and signature.',
  },
  {
    question: 'Is my token safe here?',
    answer:
      'Decoding and verification run entirely in your browser. Tokens and keys are never uploaded or stored.',
  },
  {
    question: 'Does decoding prove a token is genuine?',
    answer:
      'No. Anyone can read or forge the contents of a JWT. Trust it only after its signature has been verified.',
  },
  {
    question: 'Which algorithms can be verified?',
    answer: 'HS256, HS384, HS512, RS256, RS384 and RS512.',
  },
]
</script>

<template>
  <section class="mx-auto mt-16 max-w-3xl" aria-labelledby="faq-title">
    <h2 id="faq-title" class="mb-6 text-center text-2xl font-bold tracking-tight">
      Frequently asked questions
    </h2>
    <div class="space-y-3">
      <details
        v-for="faq in faqs"
        :key="faq.question"
        class="rounded-xl border border-slate-200 bg-white/80 dark:border-white/10 dark:bg-white/5"
      >
        <summary class="cursor-pointer px-5 py-4 font-medium">{{ faq.question }}</summary>
        <p class="px-5 pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {{ faq.answer }}
        </p>
      </details>
    </div>
  </section>
</template>

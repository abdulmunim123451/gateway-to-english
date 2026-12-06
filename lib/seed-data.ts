import { Category, DocumentItem, QuizQuestion } from '@/types/database';

export const SEED_CATEGORIES: Category[] = [
  // Top-level shelves
  {
    id: '10000000-0000-4000-8000-000000000001',
    name: 'Grammar',
    slug: 'grammar',
    description: 'Master English grammar rules, parts of speech, tenses, voice, narration, and sentence structure with clear examples.',
    icon: 'Aa',
    color: '#FF5A4E',
    parent_id: null,
  },
  {
    id: '10000000-0000-4000-8000-000000000002',
    name: 'Creative Writing',
    slug: 'creative-writing',
    description: 'Step-by-step guides, templates, and model examples for essays, letters, stories, paragraphs, poems, and dialogues.',
    icon: '✎',
    color: '#FFC933',
    parent_id: null,
  },
  {
    id: '10000000-0000-4000-8000-000000000003',
    name: 'Vocabulary',
    slug: 'vocabulary',
    description: 'Expand your word power with idioms, phrasal verbs, synonyms, antonyms, and one-word substitutions.',
    icon: '" "',
    color: '#3DDC97',
    parent_id: null,
  },
  {
    id: '10000000-0000-4000-8000-000000000004',
    name: 'Exam Prep',
    slug: 'exam-prep',
    description: 'High-scoring study notes and practice sheets for IELTS, TOEFL, competitive exams, and school board papers.',
    icon: 'A+',
    color: '#6BB6FF',
    parent_id: null,
  },
  {
    id: '10000000-0000-4000-8000-000000000005',
    name: 'Speaking & Listening',
    slug: 'speaking-listening',
    description: 'Fluency scripts, pronunciation tips, conversation starters, and active listening exercises.',
    icon: '🎙️',
    color: '#B9A3FF',
    parent_id: null,
  },
  {
    id: '10000000-0000-4000-8000-000000000006',
    name: 'Worksheets',
    slug: 'worksheets',
    description: 'Printable fill-in-the-blank, error-correction, and grammar drill worksheets with answer keys.',
    icon: '📝',
    color: '#FFC933',
    parent_id: null,
  },
  {
    id: '10000000-0000-4000-8000-000000000007',
    name: 'Practice Tests',
    slug: 'practice-tests',
    description: 'Timed mock tests and chapter quizzes to evaluate your English proficiency.',
    icon: '✅',
    color: '#3DDC97',
    parent_id: null,
  },

  // Grammar -> Parts of Speech & Subcategories
  {
    id: '10000000-0000-4000-8000-000000000101',
    name: 'Parts of Speech',
    slug: 'parts-of-speech',
    description: 'Complete notes on all 8 parts of speech in English grammar with tables, rules, and examples.',
    icon: '📚',
    color: '#FF5A4E',
    parent_id: '10000000-0000-4000-8000-000000000001',
  },
  {
    id: '10000000-0000-4000-8000-000000000111',
    name: 'Noun',
    slug: 'noun',
    description: 'Proper, common, collective, abstract, countable, and uncountable nouns explained.',
    icon: '🏷️',
    short_form: 'n.',
    color: '#FF5A4E',
    parent_id: '10000000-0000-4000-8000-000000000101',
  },
  {
    id: '10000000-0000-4000-8000-000000000112',
    name: 'Pronoun',
    slug: 'pronoun',
    description: 'Personal, possessive, reflexive, relative, and demonstrative pronouns.',
    icon: '👉',
    short_form: 'pron.',
    color: '#FFC933',
    parent_id: '10000000-0000-4000-8000-000000000101',
  },
  {
    id: '10000000-0000-4000-8000-000000000113',
    name: 'Verb',
    slug: 'verb',
    description: 'Action, linking, auxiliary, transitive, intransitive, and irregular verbs.',
    icon: '⚡',
    short_form: 'v.',
    color: '#3DDC97',
    parent_id: '10000000-0000-4000-8000-000000000101',
  },
  {
    id: '10000000-0000-4000-8000-000000000114',
    name: 'Adjective',
    slug: 'adjective',
    description: 'Descriptive, quantitative, comparative, and superlative adjectives with order rules.',
    icon: '🎨',
    short_form: 'adj.',
    color: '#6BB6FF',
    parent_id: '10000000-0000-4000-8000-000000000101',
  },
  {
    id: '10000000-0000-4000-8000-000000000115',
    name: 'Adverb',
    slug: 'adverb',
    description: 'Adverbs of manner, time, place, frequency, and degree with placement rules.',
    icon: '🚀',
    short_form: 'adv.',
    color: '#B9A3FF',
    parent_id: '10000000-0000-4000-8000-000000000101',
  },
  {
    id: '10000000-0000-4000-8000-000000000116',
    name: 'Preposition',
    slug: 'preposition',
    description: 'Prepositions of time, place, direction, and fixed prepositional phrases.',
    icon: '📍',
    short_form: 'prep.',
    color: '#FFC933',
    parent_id: '10000000-0000-4000-8000-000000000101',
  },
  {
    id: '10000000-0000-4000-8000-000000000117',
    name: 'Conjunction',
    slug: 'conjunction',
    description: 'Coordinating, subordinating, and correlative conjunctions for smooth writing.',
    icon: '🔗',
    short_form: 'conj.',
    color: '#3DDC97',
    parent_id: '10000000-0000-4000-8000-000000000101',
  },
  {
    id: '10000000-0000-4000-8000-000000000118',
    name: 'Interjection',
    slug: 'interjection',
    description: 'Expressive words and punctuation rules for interjections in dialogue and prose.',
    icon: '💬',
    short_form: 'interj.',
    color: '#FF5A4E',
    parent_id: '10000000-0000-4000-8000-000000000101',
  },
  {
    id: '10000000-0000-4000-8000-000000000102',
    name: 'Tenses',
    slug: 'tenses',
    description: 'All 12 English verb tenses with timelines, formulas, and everyday examples.',
    icon: '⏱️',
    color: '#6BB6FF',
    parent_id: '10000000-0000-4000-8000-000000000001',
  },
  {
    id: '10000000-0000-4000-8000-000000000103',
    name: 'Articles',
    slug: 'articles',
    description: 'Definite (the) and indefinite (a, an) articles with zero-article rules.',
    icon: '🔤',
    color: '#FFC933',
    parent_id: '10000000-0000-4000-8000-000000000001',
  },
  {
    id: '10000000-0000-4000-8000-000000000104',
    name: 'Voice',
    slug: 'voice',
    description: 'Active and passive voice conversion rules across all tenses and modals.',
    icon: '🔄',
    color: '#B9A3FF',
    parent_id: '10000000-0000-4000-8000-000000000001',
  },
  {
    id: '10000000-0000-4000-8000-000000000105',
    name: 'Narration',
    slug: 'narration',
    description: 'Direct and indirect (reported) speech rules for statements, questions, and commands.',
    icon: '🗣️',
    color: '#3DDC97',
    parent_id: '10000000-0000-4000-8000-000000000001',
  },
  {
    id: '10000000-0000-4000-8000-000000000106',
    name: 'Modals',
    slug: 'modals',
    description: 'Can, could, may, might, must, should, will, and would with nuance charts.',
    icon: '🎛️',
    color: '#FF5A4E',
    parent_id: '10000000-0000-4000-8000-000000000001',
  },
  {
    id: '10000000-0000-4000-8000-000000000107',
    name: 'Sentence Structure',
    slug: 'sentence-structure',
    description: 'Simple, compound, complex, and compound-complex sentences, clauses, and modifiers.',
    icon: '🧱',
    color: '#6BB6FF',
    parent_id: '10000000-0000-4000-8000-000000000001',
  },
  {
    id: '10000000-0000-4000-8000-000000000108',
    name: 'Punctuation',
    slug: 'punctuation',
    description: 'Commas, semicolons, colons, apostrophes, dashes, and quotation marks.',
    icon: '❗',
    color: '#FFC933',
    parent_id: '10000000-0000-4000-8000-000000000001',
  },

  // Creative Writing Subcategories
  {
    id: '10000000-0000-4000-8000-000000000201',
    name: 'Essays',
    slug: 'essays',
    description: 'Argumentative, narrative, descriptive, and expository essay structures and samples.',
    icon: '📄',
    color: '#FFC933',
    parent_id: '10000000-0000-4000-8000-000000000002',
  },
  {
    id: '10000000-0000-4000-8000-000000000202',
    name: 'Letters',
    slug: 'letters',
    description: 'Formal business letters, applications, cover letters, and informal personal letters.',
    icon: '✉️',
    color: '#6BB6FF',
    parent_id: '10000000-0000-4000-8000-000000000002',
  },
  {
    id: '10000000-0000-4000-8000-000000000203',
    name: 'Stories',
    slug: 'stories',
    description: 'Plot arcs, character development, hooks, and short story writing guides.',
    icon: '📖',
    color: '#FF5A4E',
    parent_id: '10000000-0000-4000-8000-000000000002',
  },
  {
    id: '10000000-0000-4000-8000-000000000204',
    name: 'Paragraphs',
    slug: 'paragraphs',
    description: 'Topic sentences, supporting details, transitions, and paragraph unity.',
    icon: '¶',
    color: '#3DDC97',
    parent_id: '10000000-0000-4000-8000-000000000002',
  },
  {
    id: '10000000-0000-4000-8000-000000000205',
    name: 'Poems',
    slug: 'poems',
    description: 'Meter, rhyme schemes, imagery, metaphors, haikus, and sonnets.',
    icon: '🪶',
    color: '#B9A3FF',
    parent_id: '10000000-0000-4000-8000-000000000002',
  },
  {
    id: '10000000-0000-4000-8000-000000000206',
    name: 'Dialogues',
    slug: 'dialogues',
    description: 'Natural conversation writing, dialogue tags, pacing, and script formatting.',
    icon: '🗨️',
    color: '#FFC933',
    parent_id: '10000000-0000-4000-8000-000000000002',
  },

  // Vocabulary Subcategories
  {
    id: '10000000-0000-4000-8000-000000000301',
    name: 'Idioms',
    slug: 'idioms',
    description: 'Common English idioms and proverbs with meanings and real-life sentences.',
    icon: '💡',
    color: '#3DDC97',
    parent_id: '10000000-0000-4000-8000-000000000003',
  },
  {
    id: '10000000-0000-4000-8000-000000000302',
    name: 'Phrasal Verbs',
    slug: 'phrasal-verbs',
    description: 'Essential separable and inseparable phrasal verbs organized by root verb.',
    icon: '🧩',
    color: '#6BB6FF',
    parent_id: '10000000-0000-4000-8000-000000000003',
  },
  {
    id: '10000000-0000-4000-8000-000000000303',
    name: 'Synonyms & Antonyms',
    slug: 'synonyms-antonyms',
    description: 'High-frequency synonym and antonym pairs for sharper writing and exams.',
    icon: '⚖️',
    color: '#FFC933',
    parent_id: '10000000-0000-4000-8000-000000000003',
  },
  {
    id: '10000000-0000-4000-8000-000000000304',
    name: 'One-word Substitution',
    slug: 'one-word-substitution',
    description: 'Concise single-word replacements for common phrases in competitive exams.',
    icon: '🎯',
    color: '#FF5A4E',
    parent_id: '10000000-0000-4000-8000-000000000003',
  },

  // Exam Prep Subcategories
  {
    id: '10000000-0000-4000-8000-000000000401',
    name: 'IELTS',
    slug: 'ielts',
    description: 'IELTS Writing Task 1 & 2, Speaking cue cards, and Band 8+ vocabulary PDFs.',
    icon: '🌍',
    color: '#6BB6FF',
    parent_id: '10000000-0000-4000-8000-000000000004',
  },
  {
    id: '10000000-0000-4000-8000-000000000402',
    name: 'TOEFL',
    slug: 'toefl',
    description: 'TOEFL iBT integrated writing, reading comprehension, and grammar checklists.',
    icon: '🎓',
    color: '#B9A3FF',
    parent_id: '10000000-0000-4000-8000-000000000004',
  },
  {
    id: '10000000-0000-4000-8000-000000000403',
    name: 'Competitive Exams',
    slug: 'competitive-exams',
    description: 'Error spotting, cloze tests, and para-jumbles for competitive entrance tests.',
    icon: '🏆',
    color: '#FFC933',
    parent_id: '10000000-0000-4000-8000-000000000004',
  },
  {
    id: '10000000-0000-4000-8000-000000000404',
    name: 'School Board',
    slug: 'school-board',
    description: 'Class 9-12 grammar revision sheets, letter formats, and comprehension guides.',
    icon: '🏫',
    color: '#3DDC97',
    parent_id: '10000000-0000-4000-8000-000000000004',
  },
];

export const SEED_DOCUMENTS: DocumentItem[] = [
  {
    id: '20000000-0000-4000-8000-000000000001',
    title: 'Noun: Definition, Types & Examples',
    slug: 'parts-of-speech-noun-notes-pdf',
    description: 'Complete guide to English nouns: proper, common, collective, abstract, countable, and uncountable nouns with rules and practice exercises.',
    category_id: '10000000-0000-4000-8000-000000000111',
    file_url: '/sample-pdfs/parts-of-speech-noun-notes-pdf.pdf',
    thumbnail_url: null,
    level: 'beginner',
    pages: 8,
    file_size: '1.4 MB',
    tags: ['noun', 'parts of speech', 'grammar', 'countable', 'abstract noun', 'beginner'],
    download_count: 4820,
    view_count: 12450,
    is_featured: true,
    created_at: '2026-11-10T09:00:00Z',
    updated_at: '2026-12-01T09:00:00Z',
    body_html: `
      <h2>What Is a Noun?</h2>
      <p>A <strong>noun</strong> is a naming word used to identify any of a class of people, places, things, animals, or abstract ideas. In English grammar, nouns are the foundational building blocks of sentences—they most commonly function as the subject of a verb, the direct or indirect object of a verb, or the object of a preposition.</p>
      <p>Understanding how nouns behave—especially whether they are countable or uncountable, singular or plural, concrete or abstract—helps you choose the right articles (<em>a</em>, <em>an</em>, <em>the</em>) and ensure accurate subject-verb agreement in every sentence you write.</p>

      <h2>8 Main Types of Nouns</h2>
      <ul>
        <li><strong>Proper Nouns:</strong> Specific names of people, places, days, or organizations, always capitalized. Examples: <em>London, Ayesha, Monday, Oxford University</em>.</li>
        <li><strong>Common Nouns:</strong> General names for everyday items or people. Examples: <em>city, teacher, river, notebook</em>.</li>
        <li><strong>Concrete Nouns:</strong> Things you can perceive with your five senses. Examples: <em>coffee, thunder, silk, guitar</em>.</li>
        <li><strong>Abstract Nouns:</strong> Ideas, emotions, qualities, or states that cannot be touched. Examples: <em>courage, freedom, curiosity, honesty</em>.</li>
        <li><strong>Collective Nouns:</strong> Words representing a group acting as a single unit. Examples: <em>team, flock, committee, audience</em>.</li>
        <li><strong>Countable Nouns:</strong> Nouns you can count individually and pluralize. Examples: <em>one apple, three apples; a book, five books</em>.</li>
        <li><strong>Uncountable (Mass) Nouns:</strong> Substances or concepts that cannot be counted as separate units. Examples: <em>water, advice, information, luggage</em>.</li>
        <li><strong>Compound Nouns:</strong> Two or more words joined to create a single noun. Examples: <em>toothbrush, mother-in-law, swimming pool</em>.</li>
      </ul>

      <h2>Common Mistakes to Avoid</h2>
      <p>Many learners mistakenly add an <em>-s</em> to uncountable nouns such as <em>informations</em>, <em>advices</em>, or <em>furnitures</em>. In standard English, these remain singular: use <em>"a piece of advice"</em> or <em>"some useful information."</em> Similarly, collective nouns take a singular verb in American English when the group acts together (<em>"The team is winning"</em>).</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Can a word be both a noun and a verb?</h3>
      <p>Yes! Many English words change function depending on context. For example, <em>"book"</em> is a noun in <em>"I read a book"</em> and a verb in <em>"Let us book a ticket."</em></p>
      <h3>How do I form plural nouns?</h3>
      <p>Most nouns add <em>-s</em> (<em>cats</em>) or <em>-es</em> after s, sh, ch, x, z (<em>boxes</em>). Irregular nouns change form entirely (<em>child → children</em>, <em>mouse → mice</em>).</p>
    `,
  },
  {
    id: '20000000-0000-4000-8000-000000000002',
    title: 'All 12 English Tenses Chart & Rules',
    slug: 'all-12-english-tenses-chart-pdf',
    description: 'Master Present, Past, and Future tenses with clear formulas, timeline diagrams, signal words, and real-life example sentences.',
    category_id: '10000000-0000-4000-8000-000000000102',
    file_url: '/sample-pdfs/all-12-english-tenses-chart-pdf.pdf',
    thumbnail_url: null,
    level: 'beginner',
    pages: 12,
    file_size: '2.1 MB',
    tags: ['tenses', 'verb tenses', 'grammar', 'present perfect', 'past continuous', 'chart'],
    download_count: 7340,
    view_count: 18900,
    is_featured: true,
    created_at: '2026-11-12T10:00:00Z',
    updated_at: '2026-12-02T10:00:00Z',
    body_html: `
      <h2>Why Verb Tenses Matter</h2>
      <p><strong>Verb tenses</strong> tell your reader or listener <em>when</em> an action happens—in the past, present, or future—and <em>how</em> it unfolds (whether it is habitual, ongoing, completed, or continuing up to another point in time). English organizes time into 3 broad frames, each with 4 aspects: Simple, Continuous (Progressive), Perfect, and Perfect Continuous, giving 12 core tenses.</p>

      <h2>The 12 Tenses at a Glance</h2>
      <ul>
        <li><strong>Simple Present:</strong> Habits, general truths, and schedules. Formula: <code>Subject + V1(s/es)</code>. Example: <em>"Water boils at 100°C."</em></li>
        <li><strong>Present Continuous:</strong> Actions happening right now or temporary situations. Formula: <code>am/is/are + V-ing</code>. Example: <em>"She is writing an essay."</em></li>
        <li><strong>Present Perfect:</strong> Past actions connected to the present or life experiences. Formula: <code>has/have + V3</code>. Example: <em>"I have finished my notes."</em></li>
        <li><strong>Present Perfect Continuous:</strong> Actions started in the past and still continuing. Formula: <code>has/have been + V-ing</code>. Example: <em>"They have been studying for two hours."</em></li>
        <li><strong>Simple Past:</strong> Completed actions at a specific past time. Formula: <code>Subject + V2</code>. Example: <em>"We visited the library yesterday."</em></li>
        <li><strong>Past Continuous:</strong> Ongoing past actions, often interrupted. Formula: <code>was/were + V-ing</code>. Example: <em>"I was reading when the phone rang."</em></li>
        <li><strong>Past Perfect:</strong> An action completed before another past action. Formula: <code>had + V3</code>. Example: <em>"The train had left before we arrived."</em></li>
        <li><strong>Past Perfect Continuous:</strong> Duration before a past event. Formula: <code>had been + V-ing</code>.</li>
        <li><strong>Simple Future:</strong> Predictions, promises, and spontaneous decisions. Formula: <code>will + V1</code>. Example: <em>"I will send you the PDF."</em></li>
        <li><strong>Future Continuous:</strong> Action in progress at a future time. Formula: <code>will be + V-ing</code>.</li>
        <li><strong>Future Perfect:</strong> Action completed before a future deadline. Formula: <code>will have + V3</code>.</li>
        <li><strong>Future Perfect Continuous:</strong> Duration up to a future point. Formula: <code>will have been + V-ing</code>.</li>
      </ul>

      <h2>Frequently Asked Questions</h2>
      <h3>What is the difference between Simple Past and Present Perfect?</h3>
      <p>Use <strong>Simple Past</strong> when the time is finished and stated (<em>"I saw him yesterday"</em>). Use <strong>Present Perfect</strong> when the time is unspecified or still ongoing (<em>"I have seen that film twice"</em>).</p>
      <h3>Which tenses are most common in everyday English?</h3>
      <p>Simple Present, Simple Past, Present Continuous, Present Perfect, and Simple Future cover over 85% of daily conversation and academic writing.</p>
    `,
  },
  {
    id: '20000000-0000-4000-8000-000000000003',
    title: 'Verbs: Action, Auxiliary & Irregular Forms',
    slug: 'parts-of-speech-verb-notes-pdf',
    description: 'Learn transitive vs intransitive verbs, linking verbs, modal auxiliaries, and the top 100 irregular verb forms in one printable PDF.',
    category_id: '10000000-0000-4000-8000-000000000113',
    file_url: '/sample-pdfs/parts-of-speech-verb-notes-pdf.pdf',
    thumbnail_url: null,
    level: 'beginner',
    pages: 10,
    file_size: '1.6 MB',
    tags: ['verb', 'parts of speech', 'irregular verbs', 'grammar', 'auxiliary'],
    download_count: 3910,
    view_count: 9800,
    is_featured: true,
    created_at: '2026-11-15T11:00:00Z',
    updated_at: '2026-12-01T11:00:00Z',
    body_html: `
      <h2>What Is a Verb?</h2>
      <p>A <strong>verb</strong> is the engine of every English sentence. It expresses an action (<em>run, write, build</em>), an occurrence (<em>happen, become</em>), or a state of being (<em>is, seem, exist</em>). Without a finite verb, a group of words cannot form a complete grammatical sentence.</p>

      <h2>Core Categories of Verbs</h2>
      <ul>
        <li><strong>Action Verbs (Dynamic):</strong> Describe physical or mental actions. Example: <em>"Maya sketched a portrait."</em></li>
        <li><strong>Stative Verbs:</strong> Describe states, thoughts, or possession and are rarely used in continuous tenses. Examples: <em>know, believe, love, own</em>.</li>
        <li><strong>Transitive vs. Intransitive:</strong> Transitive verbs require a direct object (<em>"She kicked the ball"</em>), whereas intransitive verbs do not take an object (<em>"The baby slept peacefully"</em>).</li>
        <li><strong>Linking Verbs:</strong> Connect the subject to a subject complement. Examples: <em>be, seem, appear, feel, taste</em>.</li>
        <li><strong>Auxiliary (Helping) Verbs:</strong> Support main verbs to form tenses, questions, and passive voice (<em>be, do, have</em>), plus modal verbs (<em>can, must, should</em>).</li>
      </ul>

      <h2>Regular vs. Irregular Verbs</h2>
      <p>Regular verbs form their past tense and past participle by adding <em>-ed</em> (<em>walk → walked → walked</em>). Irregular verbs follow unique patterns (<em>go → went → gone</em>, <em>write → wrote → written</em>, <em>cut → cut → cut</em>). Our downloadable PDF includes a grouped reference table of the 100 most tested irregular verbs.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Can a verb be both transitive and intransitive?</h3>
      <p>Yes! Verbs like <em>eat, read,</em> and <em>open</em> work both ways: <em>"She opened the door"</em> (transitive) vs. <em>"The door opened"</em> (intransitive).</p>
    `,
  },
  {
    id: '20000000-0000-4000-8000-000000000004',
    title: 'Essay Writing Mastery: Structure & Samples',
    slug: 'creative-writing-essay-structure-pdf',
    description: 'Write high-scoring essays with proven thesis formulas, hook techniques, transition words, and 4 full model essays.',
    category_id: '10000000-0000-4000-8000-000000000201',
    file_url: '/sample-pdfs/creative-writing-essay-structure-pdf.pdf',
    thumbnail_url: null,
    level: 'medium',
    pages: 14,
    file_size: '2.3 MB',
    tags: ['essay', 'creative writing', 'thesis', 'ielts writing', 'academic writing'],
    download_count: 5120,
    view_count: 14200,
    is_featured: true,
    created_at: '2026-11-18T12:00:00Z',
    updated_at: '2026-12-03T12:00:00Z',
    body_html: `
      <h2>Anatomy of a Winning Essay</h2>
      <p>Whether you are writing for a school exam, IELTS Task 2, or a university application, every strong <strong>essay</strong> follows a clear, logical architecture: an engaging introduction, well-developed body paragraphs, and a memorable conclusion. Clarity and coherence always beat overly complicated vocabulary.</p>

      <h2>The 5-Part Essay Blueprint</h2>
      <ul>
        <li><strong>1. The Hook:</strong> Open with a surprising fact, a thought-provoking question, or a vivid scene to capture attention immediately.</li>
        <li><strong>2. Background & Thesis Statement:</strong> Narrow your topic and state your central argument in one crisp sentence at the end of the introduction.</li>
        <li><strong>3. Body Paragraphs (PEEL Method):</strong> Start with a <em>Point</em> (topic sentence), provide <em>Evidence</em> (example/data), <em>Explain</em> why it matters, and <em>Link</em> back to your thesis.</li>
        <li><strong>4. Counterargument (for Persuasive Essays):</strong> Acknowledge the opposing view fairly and refute it with stronger reasoning.</li>
        <li><strong>5. Conclusion:</strong> Restate your thesis in fresh words, synthesize key points, and leave the reader with a final takeaway—never introduce brand-new arguments here.</li>
      </ul>

      <h2>High-Impact Transition Phrases</h2>
      <p>Use transitions purposefully: <em>Furthermore, In addition</em> (to add); <em>However, Conversely</em> (to contrast); <em>Consequently, Therefore</em> (to show cause and effect); <em>For instance, Specifically</em> (to illustrate).</p>

      <h2>Frequently Asked Questions</h2>
      <h3>How long should an introduction be?</h3>
      <p>Aim for 10–15% of your total word count—typically 3 to 5 focused sentences.</p>
    `,
  },
  {
    id: '20000000-0000-4000-8000-000000000005',
    title: '100 Essential English Idioms & Meanings',
    slug: 'vocabulary-100-essential-idioms-pdf',
    description: 'Boost your fluency with 100 everyday idioms grouped by theme (work, emotions, time, success), complete with meanings and natural sentences.',
    category_id: '10000000-0000-4000-8000-000000000301',
    file_url: '/sample-pdfs/vocabulary-100-essential-idioms-pdf.pdf',
    thumbnail_url: null,
    level: 'medium',
    pages: 11,
    file_size: '1.8 MB',
    tags: ['idioms', 'vocabulary', 'fluency', 'speaking', 'ielts'],
    download_count: 4290,
    view_count: 11300,
    is_featured: true,
    created_at: '2026-11-20T08:00:00Z',
    updated_at: '2026-12-02T08:00:00Z',
    body_html: `
      <h2>What Are Idioms?</h2>
      <p>An <strong>idiom</strong> is a fixed expression whose figurative meaning differs from the literal meanings of its individual words. For example, <em>"break a leg"</em> means "good luck," and <em>"under the weather"</em> means "feeling slightly ill." Native speakers use idioms constantly in conversation, journalism, and storytelling.</p>

      <h2>Popular Idioms by Theme</h2>
      <ul>
        <li><strong>Success & Effort:</strong> <em>Burn the midnight oil</em> (work late), <em>hit the nail on the head</em> (be exactly right), <em>go the extra mile</em> (make extra effort).</li>
        <li><strong>Communication:</strong> <em>Beat around the bush</em> (avoid the main point), <em>break the ice</em> (ease tension), <em>spill the beans</em> (reveal a secret).</li>
        <li><strong>Time & Decisions:</strong> <em>Once in a blue moon</em> (very rarely), <em>on the fence</em> (undecided), <em>call it a day</em> (stop working for now).</li>
        <li><strong>Challenges:</strong> <em>Bite the bullet</em> (face something difficult bravely), <em>a blessing in disguise</em> (a good thing that seemed bad at first).</li>
      </ul>

      <h2>Tips for Using Idioms Naturally</h2>
      <p>Never force idioms into every sentence—one or two well-placed idioms in a conversation or essay sound natural, while overusing them feels unnatural. Also check whether an idiom fits formal or informal contexts before using it in academic writing.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Should I use idioms in IELTS Speaking?</h3>
      <p>Yes! Using idiomatic language accurately and naturally is one of the criteria for Band 7+ in Lexical Resource during the IELTS Speaking test.</p>
    `,
  },
  {
    id: '20000000-0000-4000-8000-000000000006',
    title: 'Active & Passive Voice Complete Guide',
    slug: 'grammar-active-passive-voice-pdf',
    description: 'Step-by-step rules for converting active sentences to passive voice across all tenses, modals, and imperatives.',
    category_id: '10000000-0000-4000-8000-000000000104',
    file_url: '/sample-pdfs/grammar-active-passive-voice-pdf.pdf',
    thumbnail_url: null,
    level: 'medium',
    pages: 9,
    file_size: '1.5 MB',
    tags: ['voice', 'active passive', 'grammar', 'exams'],
    download_count: 3150,
    view_count: 8400,
    is_featured: false,
    created_at: '2026-11-22T14:00:00Z',
    updated_at: '2026-12-01T14:00:00Z',
    body_html: `
      <h2>Active vs. Passive Voice</h2>
      <p>In the <strong>active voice</strong>, the subject performs the action: <em>"The chef cooked the meal."</em> In the <strong>passive voice</strong>, the subject receives the action: <em>"The meal was cooked by the chef."</em> Active voice is direct and energetic, while passive voice is useful when the doer is unknown, obvious, or less important than the result.</p>
      <h2>The Golden Conversion Formula</h2>
      <p>To convert an active sentence into passive voice: (1) Move the object to the subject position, (2) Insert the appropriate form of <strong>be</strong> matching the original tense, (3) Use the <strong>past participle (V3)</strong> of the main verb, and (4) Optionally add <em>"by + agent"</em>.</p>
      <ul>
        <li><strong>Simple Present:</strong> <em>Writes → is/are written</em></li>
        <li><strong>Present Continuous:</strong> <em>Is writing → is being written</em></li>
        <li><strong>Simple Past:</strong> <em>Wrote → was/were written</em></li>
        <li><strong>Present Perfect:</strong> <em>Has written → has been written</em></li>
        <li><strong>Modals:</strong> <em>Must finish → must be finished</em></li>
      </ul>
      <h2>Frequently Asked Questions</h2>
      <h3>Which tenses do not have a standard passive form?</h3>
      <p>Perfect continuous tenses (e.g., Present Perfect Continuous) and Future Continuous are almost never used in the passive voice because stacking <em>been being</em> sounds awkward.</p>
    `,
  },
  {
    id: '20000000-0000-4000-8000-000000000007',
    title: 'Direct & Indirect Speech (Narration) Rules',
    slug: 'grammar-direct-indirect-speech-pdf',
    description: 'Master tense backshifting, pronoun changes, and reporting verbs for statements, questions, and exclamations.',
    category_id: '10000000-0000-4000-8000-000000000105',
    file_url: '/sample-pdfs/grammar-direct-indirect-speech-pdf.pdf',
    thumbnail_url: null,
    level: 'medium',
    pages: 9,
    file_size: '1.3 MB',
    tags: ['narration', 'direct indirect speech', 'reported speech', 'grammar'],
    download_count: 2890,
    view_count: 7600,
    is_featured: false,
    created_at: '2026-11-23T14:00:00Z',
    updated_at: '2026-12-01T14:00:00Z',
    body_html: `
      <h2>What Is Narration (Reported Speech)?</h2>
      <p><strong>Direct speech</strong> quotes a speaker's exact words inside quotation marks: <em>Sara said, "I am learning French."</em> <strong>Indirect (reported) speech</strong> conveys the message without quoting word-for-word: <em>Sara said that she was learning French.</em></p>
      <h2>Key Rules for Backshifting</h2>
      <ul>
        <li><strong>Simple Present → Simple Past:</strong> <em>"I like tea" → He said he liked tea.</em></li>
        <li><strong>Present Continuous → Past Continuous:</strong> <em>"I am working" → She said she was working.</em></li>
        <li><strong>Simple Past → Past Perfect:</strong> <em>"I visited Rome" → He said he had visited Rome.</em></li>
        <li><strong>Time Words Shift:</strong> <em>today → that day</em>, <em>tomorrow → the next day</em>, <em>yesterday → the previous day</em>, <em>here → there</em>.</li>
      </ul>
      <h2>Questions & Commands</h2>
      <p>For yes/no questions, use <em>if</em> or <em>whether</em> and restore normal subject-verb word order (no question mark): <em>He asked if I was ready.</em> For commands, use <em>told/asked + object + to-infinitive</em>.</p>
      <h2>Frequently Asked Questions</h2>
      <h3>When do we NOT backshift tenses?</h3>
      <p>Do not backshift when the reporting verb is in the present tense (<em>"She says she is happy"</em>) or when reporting a universal truth (<em>"The teacher said the Earth orbits the Sun"</em>).</p>
    `,
  },
  {
    id: '20000000-0000-4000-8000-000000000008',
    title: 'IELTS Writing Task 2 Band 8+ Blueprint',
    slug: 'exam-prep-ielts-writing-task-2-pdf',
    description: 'Score Band 8+ in IELTS Writing Task 2 with essay templates, coherence checklists, lexical upgrades, and annotated sample answers.',
    category_id: '10000000-0000-4000-8000-000000000401',
    file_url: '/sample-pdfs/exam-prep-ielts-writing-task-2-pdf.pdf',
    thumbnail_url: null,
    level: 'advanced',
    pages: 16,
    file_size: '2.7 MB',
    tags: ['ielts', 'exam prep', 'writing', 'advanced', 'essay'],
    download_count: 6150,
    view_count: 15900,
    is_featured: true,
    created_at: '2026-11-25T09:00:00Z',
    updated_at: '2026-12-04T09:00:00Z',
    body_html: `
      <h2>Understanding IELTS Writing Task 2</h2>
      <p>In <strong>IELTS Writing Task 2</strong>, you must write at least 250 words in 40 minutes in response to an opinion, discussion, problem-solution, advantage-disadvantage, or two-part question. Examiners score four equal criteria: Task Response, Coherence and Cohesion, Lexical Resource, and Grammatical Range and Accuracy.</p>
      <h2>Band 8+ Paragraphing Strategy</h2>
      <ul>
        <li><strong>Introduction (2–3 sentences):</strong> Paraphrase the prompt + give a clear thesis/position.</li>
        <li><strong>Body Paragraph 1 (4–5 sentences):</strong> Main idea 1 + explanation + specific real-world example.</li>
        <li><strong>Body Paragraph 2 (4–5 sentences):</strong> Main idea 2 (or opposing view) + explanation + example.</li>
        <li><strong>Conclusion (2 sentences):</strong> Summarize your stance without copying earlier phrasing.</li>
      </ul>
      <h2>Common Band-Lowering Traps</h2>
      <p>Avoid memorized clichés like <em>"With the advent of technology, it is a hotly debated topic..."</em> Instead, write directly and naturally. Always answer <em>every</em> part of the prompt—missing one half of a two-part question caps Task Response at Band 5 or 6.</p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is the ideal word count for Task 2?</h3>
      <p>Aim for 270–300 words. This gives enough depth to develop ideas fully while leaving 5 minutes to proofread for grammar and spelling.</p>
    `,
  },
  {
    id: '20000000-0000-4000-8000-000000000009',
    title: 'Formal & Informal Letter Writing Formats',
    slug: 'creative-writing-letter-formats-pdf',
    description: 'Ready-to-use templates for job applications, complaint letters, principal requests, and friendly personal letters.',
    category_id: '10000000-0000-4000-8000-000000000202',
    file_url: '/sample-pdfs/creative-writing-letter-formats-pdf.pdf',
    thumbnail_url: null,
    level: 'beginner',
    pages: 7,
    file_size: '1.1 MB',
    tags: ['letters', 'formal letter', 'creative writing', 'school board'],
    download_count: 2640,
    view_count: 6900,
    is_featured: false,
    created_at: '2026-11-26T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
    body_html: `
      <h2>Formal vs. Informal Letters</h2>
      <p><strong>Formal letters</strong> are written to officials, employers, editors, or institutions using polite, objective language and a structured block layout. <strong>Informal letters</strong> are written to friends and family with a warm, conversational tone.</p>
      <h2>Standard Formal Letter Layout</h2>
      <ul>
        <li>Sender's Address & Date</li>
        <li>Recipient's Title & Address</li>
        <li>Clear Subject Line</li>
        <li>Salutation (<em>Dear Sir/Madam</em> or <em>Dear Ms. Khan</em>)</li>
        <li>Body: Purpose → Details → Action Requested</li>
        <li>Sign-off: <em>Yours faithfully</em> (when name unknown) or <em>Yours sincerely</em> (when name known)</li>
      </ul>
      <h2>Frequently Asked Questions</h2>
      <h3>When do I use "Yours faithfully" vs "Yours sincerely"?</h3>
      <p>Use <em>Yours faithfully</em> when you open with <em>Dear Sir/Madam</em>, and <em>Yours sincerely</em> when you address the person by name (e.g., <em>Dear Mr. Ali</em>).</p>
    `,
  },
  {
    id: '20000000-0000-4000-8000-000000000010',
    title: 'Prepositions of Time, Place & Movement',
    slug: 'parts-of-speech-preposition-notes-pdf',
    description: 'Stop confusing IN, ON, and AT! Visual pyramid guide to prepositions of time, place, direction, and common verb-preposition collocations.',
    category_id: '10000000-0000-4000-8000-000000000116',
    file_url: '/sample-pdfs/parts-of-speech-preposition-notes-pdf.pdf',
    thumbnail_url: null,
    level: 'beginner',
    pages: 8,
    file_size: '1.3 MB',
    tags: ['preposition', 'parts of speech', 'in on at', 'grammar'],
    download_count: 3420,
    view_count: 8900,
    is_featured: false,
    created_at: '2026-11-28T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
    body_html: `
      <h2>Mastering IN, ON, and AT</h2>
      <p>A <strong>preposition</strong> links nouns, pronouns, or phrases to other words in a sentence, showing relationships of time, space, or direction. The easiest way to remember <em>in</em>, <em>on</em>, and <em>at</em> is the triangle rule—from widest to most specific.</p>
      <ul>
        <li><strong>AT (Most Specific):</strong> Exact times (<em>at 7:30 PM, at noon</em>) and specific points/addresses (<em>at the bus stop, at 22 Baker Street</em>).</li>
        <li><strong>ON (Medium):</strong> Days and dates (<em>on Monday, on July 4th</em>) and surfaces (<em>on the table, on the wall</em>).</li>
        <li><strong>IN (Widest):</strong> Months, years, seasons (<em>in June, in 2026, in winter</em>) and enclosed spaces/cities/countries (<em>in the box, in Karachi</em>).</li>
      </ul>
      <h2>Frequently Asked Questions</h2>
      <h3>Do we say "in the morning" or "on the morning"?</h3>
      <p>Say <em>"in the morning"</em> generally, but <em>"on Monday morning"</em> when a specific day is attached.</p>
    `,
  },
  {
    id: '20000000-0000-4000-8000-000000000011',
    title: '50 High-Frequency Phrasal Verbs PDF',
    slug: 'vocabulary-phrasal-verbs-guide-pdf',
    description: 'Master get, take, look, put, and turn phrasal verbs with separable vs inseparable grammar rules and quizzes.',
    category_id: '10000000-0000-4000-8000-000000000302',
    file_url: '/sample-pdfs/vocabulary-phrasal-verbs-guide-pdf.pdf',
    thumbnail_url: null,
    level: 'medium',
    pages: 10,
    file_size: '1.5 MB',
    tags: ['phrasal verbs', 'vocabulary', 'speaking', 'grammar'],
    download_count: 2980,
    view_count: 7100,
    is_featured: false,
    created_at: '2026-11-29T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
    body_html: `
      <h2>What Is a Phrasal Verb?</h2>
      <p>A <strong>phrasal verb</strong> combines a base verb with an adverbial particle or preposition (such as <em>up, off, out, in</em>) to create a brand-new meaning. For example, <em>give</em> means to hand over, while <em>give up</em> means to quit.</p>
      <h2>Separable vs. Inseparable</h2>
      <p>With <strong>separable</strong> phrasal verbs, you can place a noun object between the verb and particle (<em>"Turn the light off"</em> or <em>"Turn off the light"</em>)—and if the object is a pronoun, it <em>must</em> go in the middle (<em>"Turn it off"</em>). <strong>Inseparable</strong> phrasal verbs keep the verb and particle together (<em>"Look after the cat"</em>).</p>
      <h2>Frequently Asked Questions</h2>
      <h3>Why are phrasal verbs important for fluency?</h3>
      <p>In spoken English, speakers prefer <em>put off</em> over <em>postpone</em> and <em>figure out</em> over <em>comprehend</em>.</p>
    `,
  },
  {
    id: '20000000-0000-4000-8000-000000000012',
    title: 'Punctuation Rules: Commas, Colons & Dashes',
    slug: 'grammar-punctuation-rules-pdf',
    description: 'Clear examples for comma splices, Oxford commas, semicolons, colons, apostrophes, and em-dashes.',
    category_id: '10000000-0000-4000-8000-000000000108',
    file_url: '/sample-pdfs/grammar-punctuation-rules-pdf.pdf',
    thumbnail_url: null,
    level: 'beginner',
    pages: 8,
    file_size: '1.2 MB',
    tags: ['punctuation', 'commas', 'semicolon', 'grammar', 'writing'],
    download_count: 2310,
    view_count: 6200,
    is_featured: false,
    created_at: '2026-11-30T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
    body_html: `
      <h2>Why Punctuation Changes Meaning</h2>
      <p><strong>Punctuation</strong> acts like traffic signals for readers—it tells them when to pause, stop, connect ideas, or shift tone. Accurate punctuation prevents ambiguity and makes your essays and emails look polished and authoritative.</p>
      <h2>Essential Punctuation Marks</h2>
      <ul>
        <li><strong>Comma (,):</strong> Separates items in a list, follows introductory phrases, and joins two independent clauses before a coordinating conjunction (FANBOYS: <em>for, and, nor, but, or, yet, so</em>).</li>
        <li><strong>Semicolon (;):</strong> Links two closely related independent clauses without a conjunction (<em>"She loves grammar; he prefers poetry."</em>).</li>
        <li><strong>Colon (:):</strong> Introduces a list, explanation, or formal quote after a complete sentence.</li>
        <li><strong>Apostrophe ('):</strong> Shows possession (<em>the student's book</em>) or contractions (<em>don't, it's</em>). Remember: <em>its</em> = possessive, <em>it's</em> = it is.</li>
      </ul>
      <h2>Frequently Asked Questions</h2>
      <h3>What is a comma splice?</h3>
      <p>Joining two complete sentences with only a comma (<em>"I studied hard, I passed"</em>). Fix it with a period, a semicolon, or <em>", and"</em>.</p>
    `,
  },
];

export const SEED_QUIZ_QUESTIONS: QuizQuestion[] = [
  // Noun Quiz (5 questions)
  {
    id: '30000000-0000-4000-8000-000000000001',
    document_id: '20000000-0000-4000-8000-000000000001',
    question: 'Which of the following is an abstract noun?',
    options: ['Library', 'Honesty', 'Mountain', 'Teacher'],
    answer: 1,
  },
  {
    id: '30000000-0000-4000-8000-000000000002',
    document_id: '20000000-0000-4000-8000-000000000001',
    question: 'Identify the collective noun in: "The jury reached a unanimous decision."',
    options: ['reached', 'unanimous', 'jury', 'decision'],
    answer: 2,
  },
  {
    id: '30000000-0000-4000-8000-000000000003',
    document_id: '20000000-0000-4000-8000-000000000001',
    question: 'Which sentence uses an uncountable noun correctly?',
    options: [
      'She gave me many advices.',
      'We bought two new furnitures.',
      'He shared useful information with us.',
      'I need three luggages for the trip.',
    ],
    answer: 2,
  },
  {
    id: '30000000-0000-4000-8000-000000000004',
    document_id: '20000000-0000-4000-8000-000000000001',
    question: 'Which word is a proper noun?',
    options: ['country', 'river', 'Karachi', 'student'],
    answer: 2,
  },
  {
    id: '30000000-0000-4000-8000-000000000005',
    document_id: '20000000-0000-4000-8000-000000000001',
    question: 'What is the irregular plural form of "mouse"?',
    options: ['mouses', 'mice', 'mices', 'mouse'],
    answer: 1,
  },

  // Tenses Quiz (5 questions)
  {
    id: '30000000-0000-4000-8000-000000000006',
    document_id: '20000000-0000-4000-8000-000000000002',
    question: 'Choose the Present Perfect sentence:',
    options: [
      'She wrote three essays yesterday.',
      'She is writing an essay now.',
      'She has written three essays this week.',
      'She will write an essay tomorrow.',
    ],
    answer: 2,
  },
  {
    id: '30000000-0000-4000-8000-000000000007',
    document_id: '20000000-0000-4000-8000-000000000002',
    question: 'Which tense describes an action completed before another past action?',
    options: ['Simple Past', 'Past Continuous', 'Past Perfect', 'Present Perfect'],
    answer: 2,
  },
  {
    id: '30000000-0000-4000-8000-000000000008',
    document_id: '20000000-0000-4000-8000-000000000002',
    question: 'Complete: "Water _____ at 100 degrees Celsius."',
    options: ['boiling', 'boils', 'is boil', 'has boiled'],
    answer: 1,
  },
  {
    id: '30000000-0000-4000-8000-000000000009',
    document_id: '20000000-0000-4000-8000-000000000002',
    question: 'Complete: "I _____ a book when the lights went out."',
    options: ['read', 'was reading', 'have read', 'will read'],
    answer: 1,
  },
  {
    id: '30000000-0000-4000-8000-000000000010',
    document_id: '20000000-0000-4000-8000-000000000002',
    question: 'Which formula belongs to Future Perfect?',
    options: ['will + V1', 'will be + V-ing', 'will have + V3', 'had + V3'],
    answer: 2,
  },
];


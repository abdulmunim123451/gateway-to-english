-- Gateway to English - Seed Data

-- 1. Categories
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000001', 'Grammar', 'grammar', 'Master English grammar rules, parts of speech, tenses, voice, narration, and sentence structure with clear examples.', 'Aa', NULL, '#FF5A4E', NULL) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000002', 'Creative Writing', 'creative-writing', 'Step-by-step guides, templates, and model examples for essays, letters, stories, paragraphs, poems, and dialogues.', '✎', NULL, '#FFC933', NULL) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000003', 'Vocabulary', 'vocabulary', 'Expand your word power with idioms, phrasal verbs, synonyms, antonyms, and one-word substitutions.', '" "', NULL, '#3DDC97', NULL) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000004', 'Exam Prep', 'exam-prep', 'High-scoring study notes and practice sheets for IELTS, TOEFL, competitive exams, and school board papers.', 'A+', NULL, '#6BB6FF', NULL) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000005', 'Speaking & Listening', 'speaking-listening', 'Fluency scripts, pronunciation tips, conversation starters, and active listening exercises.', '🎙️', NULL, '#B9A3FF', NULL) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000006', 'Worksheets', 'worksheets', 'Printable fill-in-the-blank, error-correction, and grammar drill worksheets with answer keys.', '📝', NULL, '#FFC933', NULL) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000007', 'Practice Tests', 'practice-tests', 'Timed mock tests and chapter quizzes to evaluate your English proficiency.', '✅', NULL, '#3DDC97', NULL) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000101', 'Parts of Speech', 'parts-of-speech', 'Complete notes on all 8 parts of speech in English grammar with tables, rules, and examples.', '📚', NULL, '#FF5A4E', '10000000-0000-4000-8000-000000000001') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000111', 'Noun', 'noun', 'Proper, common, collective, abstract, countable, and uncountable nouns explained.', '🏷️', 'n.', '#FF5A4E', '10000000-0000-4000-8000-000000000101') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000112', 'Pronoun', 'pronoun', 'Personal, possessive, reflexive, relative, and demonstrative pronouns.', '👉', 'pron.', '#FFC933', '10000000-0000-4000-8000-000000000101') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000113', 'Verb', 'verb', 'Action, linking, auxiliary, transitive, intransitive, and irregular verbs.', '⚡', 'v.', '#3DDC97', '10000000-0000-4000-8000-000000000101') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000114', 'Adjective', 'adjective', 'Descriptive, quantitative, comparative, and superlative adjectives with order rules.', '🎨', 'adj.', '#6BB6FF', '10000000-0000-4000-8000-000000000101') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000115', 'Adverb', 'adverb', 'Adverbs of manner, time, place, frequency, and degree with placement rules.', '🚀', 'adv.', '#B9A3FF', '10000000-0000-4000-8000-000000000101') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000116', 'Preposition', 'preposition', 'Prepositions of time, place, direction, and fixed prepositional phrases.', '📍', 'prep.', '#FFC933', '10000000-0000-4000-8000-000000000101') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000117', 'Conjunction', 'conjunction', 'Coordinating, subordinating, and correlative conjunctions for smooth writing.', '🔗', 'conj.', '#3DDC97', '10000000-0000-4000-8000-000000000101') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000118', 'Interjection', 'interjection', 'Expressive words and punctuation rules for interjections in dialogue and prose.', '💬', 'interj.', '#FF5A4E', '10000000-0000-4000-8000-000000000101') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000102', 'Tenses', 'tenses', 'All 12 English verb tenses with timelines, formulas, and everyday examples.', '⏱️', NULL, '#6BB6FF', '10000000-0000-4000-8000-000000000001') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000103', 'Articles', 'articles', 'Definite (the) and indefinite (a, an) articles with zero-article rules.', '🔤', NULL, '#FFC933', '10000000-0000-4000-8000-000000000001') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000104', 'Voice', 'voice', 'Active and passive voice conversion rules across all tenses and modals.', '🔄', NULL, '#B9A3FF', '10000000-0000-4000-8000-000000000001') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000105', 'Narration', 'narration', 'Direct and indirect (reported) speech rules for statements, questions, and commands.', '🗣️', NULL, '#3DDC97', '10000000-0000-4000-8000-000000000001') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000106', 'Modals', 'modals', 'Can, could, may, might, must, should, will, and would with nuance charts.', '🎛️', NULL, '#FF5A4E', '10000000-0000-4000-8000-000000000001') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000107', 'Sentence Structure', 'sentence-structure', 'Simple, compound, complex, and compound-complex sentences, clauses, and modifiers.', '🧱', NULL, '#6BB6FF', '10000000-0000-4000-8000-000000000001') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000108', 'Punctuation', 'punctuation', 'Commas, semicolons, colons, apostrophes, dashes, and quotation marks.', '❗', NULL, '#FFC933', '10000000-0000-4000-8000-000000000001') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000201', 'Essays', 'essays', 'Argumentative, narrative, descriptive, and expository essay structures and samples.', '📄', NULL, '#FFC933', '10000000-0000-4000-8000-000000000002') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000202', 'Letters', 'letters', 'Formal business letters, applications, cover letters, and informal personal letters.', '✉️', NULL, '#6BB6FF', '10000000-0000-4000-8000-000000000002') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000203', 'Stories', 'stories', 'Plot arcs, character development, hooks, and short story writing guides.', '📖', NULL, '#FF5A4E', '10000000-0000-4000-8000-000000000002') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000204', 'Paragraphs', 'paragraphs', 'Topic sentences, supporting details, transitions, and paragraph unity.', '¶', NULL, '#3DDC97', '10000000-0000-4000-8000-000000000002') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000205', 'Poems', 'poems', 'Meter, rhyme schemes, imagery, metaphors, haikus, and sonnets.', '🪶', NULL, '#B9A3FF', '10000000-0000-4000-8000-000000000002') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000206', 'Dialogues', 'dialogues', 'Natural conversation writing, dialogue tags, pacing, and script formatting.', '🗨️', NULL, '#FFC933', '10000000-0000-4000-8000-000000000002') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000301', 'Idioms', 'idioms', 'Common English idioms and proverbs with meanings and real-life sentences.', '💡', NULL, '#3DDC97', '10000000-0000-4000-8000-000000000003') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000302', 'Phrasal Verbs', 'phrasal-verbs', 'Essential separable and inseparable phrasal verbs organized by root verb.', '🧩', NULL, '#6BB6FF', '10000000-0000-4000-8000-000000000003') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000303', 'Synonyms & Antonyms', 'synonyms-antonyms', 'High-frequency synonym and antonym pairs for sharper writing and exams.', '⚖️', NULL, '#FFC933', '10000000-0000-4000-8000-000000000003') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000304', 'One-word Substitution', 'one-word-substitution', 'Concise single-word replacements for common phrases in competitive exams.', '🎯', NULL, '#FF5A4E', '10000000-0000-4000-8000-000000000003') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000401', 'IELTS', 'ielts', 'IELTS Writing Task 1 & 2, Speaking cue cards, and Band 8+ vocabulary PDFs.', '🌍', NULL, '#6BB6FF', '10000000-0000-4000-8000-000000000004') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000402', 'TOEFL', 'toefl', 'TOEFL iBT integrated writing, reading comprehension, and grammar checklists.', '🎓', NULL, '#B9A3FF', '10000000-0000-4000-8000-000000000004') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000403', 'Competitive Exams', 'competitive-exams', 'Error spotting, cloze tests, and para-jumbles for competitive entrance tests.', '🏆', NULL, '#FFC933', '10000000-0000-4000-8000-000000000004') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (id, name, slug, description, icon, short_form, color, parent_id) VALUES ('10000000-0000-4000-8000-000000000404', 'School Board', 'school-board', 'Class 9-12 grammar revision sheets, letter formats, and comprehension guides.', '🏫', NULL, '#3DDC97', '10000000-0000-4000-8000-000000000004') ON CONFLICT (slug) DO NOTHING;

-- 2. Documents
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000001', 'Noun: Definition, Types & Examples', 'parts-of-speech-noun-notes-pdf', 'Complete guide to English nouns: proper, common, collective, abstract, countable, and uncountable nouns with rules and practice exercises.', '<h2>What Is a Noun?</h2>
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
      <p>Most nouns add <em>-s</em> (<em>cats</em>) or <em>-es</em> after s, sh, ch, x, z (<em>boxes</em>). Irregular nouns change form entirely (<em>child → children</em>, <em>mouse → mice</em>).</p>', '10000000-0000-4000-8000-000000000111', '/sample-pdfs/parts-of-speech-noun-notes-pdf.pdf', NULL, 'beginner', 8, '1.4 MB', ARRAY['noun', 'parts of speech', 'grammar', 'countable', 'abstract noun', 'beginner']::text[], 4820, 12450, true) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000002', 'All 12 English Tenses Chart & Rules', 'all-12-english-tenses-chart-pdf', 'Master Present, Past, and Future tenses with clear formulas, timeline diagrams, signal words, and real-life example sentences.', '<h2>Why Verb Tenses Matter</h2>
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
      <p>Simple Present, Simple Past, Present Continuous, Present Perfect, and Simple Future cover over 85% of daily conversation and academic writing.</p>', '10000000-0000-4000-8000-000000000102', '/sample-pdfs/all-12-english-tenses-chart-pdf.pdf', NULL, 'beginner', 12, '2.1 MB', ARRAY['tenses', 'verb tenses', 'grammar', 'present perfect', 'past continuous', 'chart']::text[], 7340, 18900, true) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000003', 'Verbs: Action, Auxiliary & Irregular Forms', 'parts-of-speech-verb-notes-pdf', 'Learn transitive vs intransitive verbs, linking verbs, modal auxiliaries, and the top 100 irregular verb forms in one printable PDF.', '<h2>What Is a Verb?</h2>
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
      <p>Yes! Verbs like <em>eat, read,</em> and <em>open</em> work both ways: <em>"She opened the door"</em> (transitive) vs. <em>"The door opened"</em> (intransitive).</p>', '10000000-0000-4000-8000-000000000113', '/sample-pdfs/parts-of-speech-verb-notes-pdf.pdf', NULL, 'beginner', 10, '1.6 MB', ARRAY['verb', 'parts of speech', 'irregular verbs', 'grammar', 'auxiliary']::text[], 3910, 9800, true) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000004', 'Essay Writing Mastery: Structure & Samples', 'creative-writing-essay-structure-pdf', 'Write high-scoring essays with proven thesis formulas, hook techniques, transition words, and 4 full model essays.', '<h2>Anatomy of a Winning Essay</h2>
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
      <p>Aim for 10–15% of your total word count—typically 3 to 5 focused sentences.</p>', '10000000-0000-4000-8000-000000000201', '/sample-pdfs/creative-writing-essay-structure-pdf.pdf', NULL, 'medium', 14, '2.3 MB', ARRAY['essay', 'creative writing', 'thesis', 'ielts writing', 'academic writing']::text[], 5120, 14200, true) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000005', '100 Essential English Idioms & Meanings', 'vocabulary-100-essential-idioms-pdf', 'Boost your fluency with 100 everyday idioms grouped by theme (work, emotions, time, success), complete with meanings and natural sentences.', '<h2>What Are Idioms?</h2>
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
      <p>Yes! Using idiomatic language accurately and naturally is one of the criteria for Band 7+ in Lexical Resource during the IELTS Speaking test.</p>', '10000000-0000-4000-8000-000000000301', '/sample-pdfs/vocabulary-100-essential-idioms-pdf.pdf', NULL, 'medium', 11, '1.8 MB', ARRAY['idioms', 'vocabulary', 'fluency', 'speaking', 'ielts']::text[], 4290, 11300, true) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000006', 'Active & Passive Voice Complete Guide', 'grammar-active-passive-voice-pdf', 'Step-by-step rules for converting active sentences to passive voice across all tenses, modals, and imperatives.', '<h2>Active vs. Passive Voice</h2>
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
      <p>Perfect continuous tenses (e.g., Present Perfect Continuous) and Future Continuous are almost never used in the passive voice because stacking <em>been being</em> sounds awkward.</p>', '10000000-0000-4000-8000-000000000104', '/sample-pdfs/grammar-active-passive-voice-pdf.pdf', NULL, 'medium', 9, '1.5 MB', ARRAY['voice', 'active passive', 'grammar', 'exams']::text[], 3150, 8400, false) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000007', 'Direct & Indirect Speech (Narration) Rules', 'grammar-direct-indirect-speech-pdf', 'Master tense backshifting, pronoun changes, and reporting verbs for statements, questions, and exclamations.', '<h2>What Is Narration (Reported Speech)?</h2>
      <p><strong>Direct speech</strong> quotes a speaker''s exact words inside quotation marks: <em>Sara said, "I am learning French."</em> <strong>Indirect (reported) speech</strong> conveys the message without quoting word-for-word: <em>Sara said that she was learning French.</em></p>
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
      <p>Do not backshift when the reporting verb is in the present tense (<em>"She says she is happy"</em>) or when reporting a universal truth (<em>"The teacher said the Earth orbits the Sun"</em>).</p>', '10000000-0000-4000-8000-000000000105', '/sample-pdfs/grammar-direct-indirect-speech-pdf.pdf', NULL, 'medium', 9, '1.3 MB', ARRAY['narration', 'direct indirect speech', 'reported speech', 'grammar']::text[], 2890, 7600, false) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000008', 'IELTS Writing Task 2 Band 8+ Blueprint', 'exam-prep-ielts-writing-task-2-pdf', 'Score Band 8+ in IELTS Writing Task 2 with essay templates, coherence checklists, lexical upgrades, and annotated sample answers.', '<h2>Understanding IELTS Writing Task 2</h2>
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
      <p>Aim for 270–300 words. This gives enough depth to develop ideas fully while leaving 5 minutes to proofread for grammar and spelling.</p>', '10000000-0000-4000-8000-000000000401', '/sample-pdfs/exam-prep-ielts-writing-task-2-pdf.pdf', NULL, 'advanced', 16, '2.7 MB', ARRAY['ielts', 'exam prep', 'writing', 'advanced', 'essay']::text[], 6150, 15900, true) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000009', 'Formal & Informal Letter Writing Formats', 'creative-writing-letter-formats-pdf', 'Ready-to-use templates for job applications, complaint letters, principal requests, and friendly personal letters.', '<h2>Formal vs. Informal Letters</h2>
      <p><strong>Formal letters</strong> are written to officials, employers, editors, or institutions using polite, objective language and a structured block layout. <strong>Informal letters</strong> are written to friends and family with a warm, conversational tone.</p>
      <h2>Standard Formal Letter Layout</h2>
      <ul>
        <li>Sender''s Address & Date</li>
        <li>Recipient''s Title & Address</li>
        <li>Clear Subject Line</li>
        <li>Salutation (<em>Dear Sir/Madam</em> or <em>Dear Ms. Khan</em>)</li>
        <li>Body: Purpose → Details → Action Requested</li>
        <li>Sign-off: <em>Yours faithfully</em> (when name unknown) or <em>Yours sincerely</em> (when name known)</li>
      </ul>
      <h2>Frequently Asked Questions</h2>
      <h3>When do I use "Yours faithfully" vs "Yours sincerely"?</h3>
      <p>Use <em>Yours faithfully</em> when you open with <em>Dear Sir/Madam</em>, and <em>Yours sincerely</em> when you address the person by name (e.g., <em>Dear Mr. Ali</em>).</p>', '10000000-0000-4000-8000-000000000202', '/sample-pdfs/creative-writing-letter-formats-pdf.pdf', NULL, 'beginner', 7, '1.1 MB', ARRAY['letters', 'formal letter', 'creative writing', 'school board']::text[], 2640, 6900, false) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000010', 'Prepositions of Time, Place & Movement', 'parts-of-speech-preposition-notes-pdf', 'Stop confusing IN, ON, and AT! Visual pyramid guide to prepositions of time, place, direction, and common verb-preposition collocations.', '<h2>Mastering IN, ON, and AT</h2>
      <p>A <strong>preposition</strong> links nouns, pronouns, or phrases to other words in a sentence, showing relationships of time, space, or direction. The easiest way to remember <em>in</em>, <em>on</em>, and <em>at</em> is the triangle rule—from widest to most specific.</p>
      <ul>
        <li><strong>AT (Most Specific):</strong> Exact times (<em>at 7:30 PM, at noon</em>) and specific points/addresses (<em>at the bus stop, at 22 Baker Street</em>).</li>
        <li><strong>ON (Medium):</strong> Days and dates (<em>on Monday, on July 4th</em>) and surfaces (<em>on the table, on the wall</em>).</li>
        <li><strong>IN (Widest):</strong> Months, years, seasons (<em>in June, in 2026, in winter</em>) and enclosed spaces/cities/countries (<em>in the box, in Karachi</em>).</li>
      </ul>
      <h2>Frequently Asked Questions</h2>
      <h3>Do we say "in the morning" or "on the morning"?</h3>
      <p>Say <em>"in the morning"</em> generally, but <em>"on Monday morning"</em> when a specific day is attached.</p>', '10000000-0000-4000-8000-000000000116', '/sample-pdfs/parts-of-speech-preposition-notes-pdf.pdf', NULL, 'beginner', 8, '1.3 MB', ARRAY['preposition', 'parts of speech', 'in on at', 'grammar']::text[], 3420, 8900, false) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000011', '50 High-Frequency Phrasal Verbs PDF', 'vocabulary-phrasal-verbs-guide-pdf', 'Master get, take, look, put, and turn phrasal verbs with separable vs inseparable grammar rules and quizzes.', '<h2>What Is a Phrasal Verb?</h2>
      <p>A <strong>phrasal verb</strong> combines a base verb with an adverbial particle or preposition (such as <em>up, off, out, in</em>) to create a brand-new meaning. For example, <em>give</em> means to hand over, while <em>give up</em> means to quit.</p>
      <h2>Separable vs. Inseparable</h2>
      <p>With <strong>separable</strong> phrasal verbs, you can place a noun object between the verb and particle (<em>"Turn the light off"</em> or <em>"Turn off the light"</em>)—and if the object is a pronoun, it <em>must</em> go in the middle (<em>"Turn it off"</em>). <strong>Inseparable</strong> phrasal verbs keep the verb and particle together (<em>"Look after the cat"</em>).</p>
      <h2>Frequently Asked Questions</h2>
      <h3>Why are phrasal verbs important for fluency?</h3>
      <p>In spoken English, speakers prefer <em>put off</em> over <em>postpone</em> and <em>figure out</em> over <em>comprehend</em>.</p>', '10000000-0000-4000-8000-000000000302', '/sample-pdfs/vocabulary-phrasal-verbs-guide-pdf.pdf', NULL, 'medium', 10, '1.5 MB', ARRAY['phrasal verbs', 'vocabulary', 'speaking', 'grammar']::text[], 2980, 7100, false) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.documents (id, title, slug, description, body_html, category_id, file_url, thumbnail_url, level, pages, file_size, tags, download_count, view_count, is_featured) VALUES ('20000000-0000-4000-8000-000000000012', 'Punctuation Rules: Commas, Colons & Dashes', 'grammar-punctuation-rules-pdf', 'Clear examples for comma splices, Oxford commas, semicolons, colons, apostrophes, and em-dashes.', '<h2>Why Punctuation Changes Meaning</h2>
      <p><strong>Punctuation</strong> acts like traffic signals for readers—it tells them when to pause, stop, connect ideas, or shift tone. Accurate punctuation prevents ambiguity and makes your essays and emails look polished and authoritative.</p>
      <h2>Essential Punctuation Marks</h2>
      <ul>
        <li><strong>Comma (,):</strong> Separates items in a list, follows introductory phrases, and joins two independent clauses before a coordinating conjunction (FANBOYS: <em>for, and, nor, but, or, yet, so</em>).</li>
        <li><strong>Semicolon (;):</strong> Links two closely related independent clauses without a conjunction (<em>"She loves grammar; he prefers poetry."</em>).</li>
        <li><strong>Colon (:):</strong> Introduces a list, explanation, or formal quote after a complete sentence.</li>
        <li><strong>Apostrophe (''):</strong> Shows possession (<em>the student''s book</em>) or contractions (<em>don''t, it''s</em>). Remember: <em>its</em> = possessive, <em>it''s</em> = it is.</li>
      </ul>
      <h2>Frequently Asked Questions</h2>
      <h3>What is a comma splice?</h3>
      <p>Joining two complete sentences with only a comma (<em>"I studied hard, I passed"</em>). Fix it with a period, a semicolon, or <em>", and"</em>.</p>', '10000000-0000-4000-8000-000000000108', '/sample-pdfs/grammar-punctuation-rules-pdf.pdf', NULL, 'beginner', 8, '1.2 MB', ARRAY['punctuation', 'commas', 'semicolon', 'grammar', 'writing']::text[], 2310, 6200, false) ON CONFLICT (slug) DO NOTHING;

-- 3. Quiz Questions
INSERT INTO public.quiz_questions (id, document_id, question, options, answer) VALUES ('30000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000001', 'Which of the following is an abstract noun?', '["Library","Honesty","Mountain","Teacher"]'::jsonb, 1) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, document_id, question, options, answer) VALUES ('30000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000001', 'Identify the collective noun in: "The jury reached a unanimous decision."', '["reached","unanimous","jury","decision"]'::jsonb, 2) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, document_id, question, options, answer) VALUES ('30000000-0000-4000-8000-000000000003', '20000000-0000-4000-8000-000000000001', 'Which sentence uses an uncountable noun correctly?', '["She gave me many advices.","We bought two new furnitures.","He shared useful information with us.","I need three luggages for the trip."]'::jsonb, 2) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, document_id, question, options, answer) VALUES ('30000000-0000-4000-8000-000000000004', '20000000-0000-4000-8000-000000000001', 'Which word is a proper noun?', '["country","river","Karachi","student"]'::jsonb, 2) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, document_id, question, options, answer) VALUES ('30000000-0000-4000-8000-000000000005', '20000000-0000-4000-8000-000000000001', 'What is the irregular plural form of "mouse"?', '["mouses","mice","mices","mouse"]'::jsonb, 1) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, document_id, question, options, answer) VALUES ('30000000-0000-4000-8000-000000000006', '20000000-0000-4000-8000-000000000002', 'Choose the Present Perfect sentence:', '["She wrote three essays yesterday.","She is writing an essay now.","She has written three essays this week.","She will write an essay tomorrow."]'::jsonb, 2) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, document_id, question, options, answer) VALUES ('30000000-0000-4000-8000-000000000007', '20000000-0000-4000-8000-000000000002', 'Which tense describes an action completed before another past action?', '["Simple Past","Past Continuous","Past Perfect","Present Perfect"]'::jsonb, 2) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, document_id, question, options, answer) VALUES ('30000000-0000-4000-8000-000000000008', '20000000-0000-4000-8000-000000000002', 'Complete: "Water _____ at 100 degrees Celsius."', '["boiling","boils","is boil","has boiled"]'::jsonb, 1) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, document_id, question, options, answer) VALUES ('30000000-0000-4000-8000-000000000009', '20000000-0000-4000-8000-000000000002', 'Complete: "I _____ a book when the lights went out."', '["read","was reading","have read","will read"]'::jsonb, 1) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, document_id, question, options, answer) VALUES ('30000000-0000-4000-8000-000000000010', '20000000-0000-4000-8000-000000000002', 'Which formula belongs to Future Perfect?', '["will + V1","will be + V-ing","will have + V3","had + V3"]'::jsonb, 2) ON CONFLICT (id) DO NOTHING;

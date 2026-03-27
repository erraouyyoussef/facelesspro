export type Language = 'en' | 'fr' | 'ar';

export interface Translations {
  // ── Header ──
  header_badge: string;
  header_title_faceless: string;
  header_title_pro: string;
  header_subtitle: string;

  // ── Language picker ──
  lang_en: string;
  lang_fr: string;
  lang_ar: string;

  // ── Intake Form card ──
  form_card_title: string;
  form_card_subtitle: string;

  // ── Form Fields ──
  field_topic_label: string;
  field_topic_placeholder: string;
  field_platform_label: string;
  field_length_label: string;
  field_niche_label: string;
  field_tone_label: string;

  // ── Length options ──
  length_1min_main: string;
  length_1min_sub: string;
  length_3min_main: string;
  length_3min_sub: string;
  length_810min_main: string;
  length_810min_sub: string;

  // ── Tone descriptions ──
  tone_cinematic_desc: string;
  tone_conversational_desc: string;
  tone_dark_desc: string;
  tone_energetic_desc: string;

  // ── Submit button ──
  btn_generate: string;
  btn_generating: string;
  form_incomplete_hint: string;

  // ── Loading overlay ──
  loading_title: string;
  loading_subtitle: string;

  // ── Result header ──
  result_new_video: string;
  result_start_over: string;
  result_generate_another: string;
  stat_scenes: string;
  stat_seo_titles: string;
  stat_thumbnails: string;
  stat_followups: string;

  // ── Tabs ──
  tab_script: string;
  tab_voiceover: string;
  tab_srt: string;
  tab_seo: string;
  tab_thumbnails: string;
  tab_followup: string;

  // ── Script Section ──
  script_section_title: string;
  script_section_subtitle: string;
  script_scenes_count: string; // "{n} scenes • Click any scene to expand"
  script_copy_full: string;
  script_copy_scene: string;
  label_script: string;
  label_stock: string;
  label_ai_prompt: string;
  label_text_overlay: string;
  label_voice_note: string;
  copy_btn: string;
  copied_btn: string;

  // ── Voiceover Section ──
  vo_section_title: string;
  vo_section_subtitle: string;
  vo_tip_setup_title: string;
  vo_tip_setup_body: string;
  vo_tip_ai_title: string;
  vo_tip_ai_body: string;
  vo_tip_master_title: string;
  vo_tip_master_body: string;
  vo_tone_label: string;
  vo_pacing_label: string;
  vo_ssml_label: string;
  vo_ssml_copy: string;
  vo_ssml_hint: string;

  // ── SRT Section ──
  srt_section_title: string;
  srt_section_subtitle: string;
  srt_stat_blocks: string;
  srt_stat_lines: string;
  srt_stat_format: string;
  srt_youtube_label: string;
  srt_youtube_step: string;
  srt_tiktok_label: string;
  srt_tiktok_step: string;
  srt_copy: string;
  srt_download: string;
  srt_preview_label: string;
  srt_more_lines: string;

  // ── SEO Section ──
  seo_section_title: string;
  seo_section_subtitle: string;
  seo_titles_label: string;
  seo_copy_selected: string;
  seo_best_performer: string;
  seo_ab_tip: string;
  seo_description_label: string;
  seo_copy_description: string;
  seo_tags_label: string;
  seo_copy_tags: string;
  seo_hashtags_label: string;
  seo_copy_hashtags: string;

  // ── Thumbnail Section ──
  thumb_section_title: string;
  thumb_section_subtitle: string;
  thumb_intro: string;
  thumb_ai_prompt_label: string;
  thumb_text_label: string;
  thumb_copy_prompt: string;
  thumb_tools_title: string;
  thumb_concept: string; // "Concept {n}"
  thumb_size_hint: string;

  // ── Follow-up Section ──
  followup_section_title: string;
  followup_section_subtitle: string;
  followup_ideas_label: string;
  followup_playlist_tip: string;
  checklist_label: string;
  checklist_done_count: string; // "{done} / {total} done"
  checklist_all_done: string;
  checklist_all_done_sub: string;

  // ── Footer ──
  footer_line1: string;
  footer_line2: string;
}

const en: Translations = {
  header_badge: 'AI-Powered Production Assistant',
  header_title_faceless: 'Faceless',
  header_title_pro: 'Pro',
  header_subtitle:
    'Enter your video topic. Get a complete, ready-to-use production pack in seconds — script, voiceover guide, subtitles, SEO, thumbnails, and more.',

  lang_en: 'English',
  lang_fr: 'Français',
  lang_ar: 'العربية',

  form_card_title: 'Configure Your Video',
  form_card_subtitle: 'Fill in the details below',

  field_topic_label: 'Video Topic',
  field_topic_placeholder:
    'e.g. The Roman Empire\'s Final Days, Bitcoin\'s Dark Origins, The Dunning-Kruger Effect...',
  field_platform_label: 'Platform',
  field_length_label: 'Video Length',
  field_niche_label: 'Niche Style',
  field_tone_label: 'Tone',

  length_1min_main: '~1 min',
  length_1min_sub: 'Shorts / Hook',
  length_3min_main: '~3 min',
  length_3min_sub: 'Mid-form',
  length_810min_main: '8–10 min',
  length_810min_sub: 'Deep Dive',

  tone_cinematic_desc: 'Dramatic • Documentary • Epic',
  tone_conversational_desc: 'Warm • Relatable • Friendly',
  tone_dark_desc: 'Unsettling • Slow-burn • Tense',
  tone_energetic_desc: 'High-octane • Punchy • Fast',

  btn_generate: 'Generate Production Pack',
  btn_generating: 'Generating Your Production Pack...',
  form_incomplete_hint: 'Fill in all fields to unlock your production pack',

  loading_title: 'Building Your Production Pack',
  loading_subtitle: 'Writing scripts, crafting prompts, generating SEO...',

  result_new_video: 'New Video',
  result_start_over: 'Start Over',
  result_generate_another: 'Generate Another Video Pack',
  stat_scenes: 'Scenes',
  stat_seo_titles: 'SEO Titles',
  stat_thumbnails: 'Thumbnails',
  stat_followups: 'Follow-ups',

  tab_script: 'Script',
  tab_voiceover: 'Voiceover',
  tab_srt: 'Subtitles',
  tab_seo: 'SEO Pack',
  tab_thumbnails: 'Thumbnails',
  tab_followup: 'Ideas & Checklist',

  script_section_title: 'Retention-Optimized Script',
  script_section_subtitle: 'Scene-by-scene breakdown with visual direction',
  script_scenes_count: '{n} scenes • Click any scene to expand',
  script_copy_full: 'Copy Full Script',
  script_copy_scene: 'Copy Scene',
  label_script: 'Script',
  label_stock: 'Stock Footage Query',
  label_ai_prompt: 'AI Image Prompt',
  label_text_overlay: 'Text Overlay',
  label_voice_note: 'Voice Director Note',
  copy_btn: 'Copy',
  copied_btn: 'Copied!',

  vo_section_title: 'Voiceover Guide',
  vo_section_subtitle: 'Tone, pacing, and SSML markup for AI or human VO',
  vo_tip_setup_title: 'Recording Setup',
  vo_tip_setup_body:
    'Treat your room: record in a closet with hanging clothes, or use a reflection filter. Aim for -60dB noise floor.',
  vo_tip_ai_title: 'ElevenLabs AI',
  vo_tip_ai_body:
    'Paste SSML into ElevenLabs → Adam or Antoni voice → Stability 0.45, Similarity 0.75 for best results.',
  vo_tip_master_title: 'Mastering',
  vo_tip_master_body:
    'Target -14 LUFS (YouTube), -16 LUFS (Podcast). Use iZotope RX or Auphonic to remove noise and level automatically.',
  vo_tone_label: 'Tone Direction',
  vo_pacing_label: 'Pacing Guide',
  vo_ssml_label: 'SSML Hook Markup',
  vo_ssml_copy: 'Copy SSML',
  vo_ssml_hint:
    '💡 Paste this into ElevenLabs, Google TTS, or Azure Cognitive Services for AI voice generation with proper emphasis.',

  srt_section_title: 'SRT Subtitle File',
  srt_section_subtitle: 'Upload-ready captions for YouTube, TikTok, and more',
  srt_stat_blocks: 'Subtitle Blocks',
  srt_stat_lines: 'Total Lines',
  srt_stat_format: 'Format',
  srt_youtube_label: '▶ YouTube',
  srt_youtube_step: 'Upload → Subtitles → Add → Upload file (.srt)',
  srt_tiktok_label: '♪ TikTok',
  srt_tiktok_step: 'Edit video → Captions → Upload SRT → Review sync',
  srt_copy: 'Copy SRT',
  srt_download: 'Download .srt File',
  srt_preview_label: 'SRT Preview',
  srt_more_lines: '\n\n... (more lines below — download to see full file)',

  seo_section_title: 'SEO Package',
  seo_section_subtitle: '5 title options, description, tags & hashtags',
  seo_titles_label: '📌 5 Title Options (A/B Test These)',
  seo_copy_selected: 'Copy Selected',
  seo_best_performer: 'Best Performer',
  seo_ab_tip:
    '💡 Pro tip: Test titles A/B with TubeBuddy or run polls in your community tab before uploading.',
  seo_description_label: '📝 Video Description',
  seo_copy_description: 'Copy Description',
  seo_tags_label: '🏷️ SEO Tags',
  seo_copy_tags: 'Copy All Tags',
  seo_hashtags_label: '# Hashtags',
  seo_copy_hashtags: 'Copy Hashtags',

  thumb_section_title: '3 Thumbnail Concepts',
  thumb_section_subtitle: 'AI image prompts + text layer direction',
  thumb_intro:
    'Generate these with Midjourney v6, DALL-E 3, or Adobe Firefly. Then add text in Canva or Photoshop. Target 1280×720px at under 2MB.',
  thumb_ai_prompt_label: '🎨 AI Image Prompt',
  thumb_text_label: '✍️ Text Layer Direction',
  thumb_copy_prompt: 'Copy Prompt',
  thumb_tools_title: '🛠 Recommended Thumbnail Tools',
  thumb_concept: 'Concept {n}',
  thumb_size_hint: '16:9 → 1280 × 720px',

  followup_section_title: 'Follow-Up Ideas & Production Checklist',
  followup_section_subtitle: '5 video ideas + interactive production checklist',
  followup_ideas_label: '5 Follow-Up Video Ideas',
  followup_playlist_tip:
    '💡 Upload these as a playlist series for compounding channel authority.',
  checklist_label: '✅ Production Checklist',
  checklist_done_count: '{done} / {total} done',
  checklist_all_done: "🎉",
  checklist_all_done_sub: 'All done! Time to publish.',

  footer_line1: 'FacelessPro — AI Video Production Pack Generator',
  footer_line2:
    'Scripts optimized for retention • Prompts ready to paste • Checklists ready to ship',
};

const fr: Translations = {
  header_badge: 'Assistant de Production Alimenté par IA',
  header_title_faceless: 'Faceless',
  header_title_pro: 'Pro',
  header_subtitle:
    "Entrez votre sujet vidéo. Obtenez un pack de production complet en secondes — script, guide de voix off, sous-titres, SEO, miniatures et bien plus.",

  lang_en: 'English',
  lang_fr: 'Français',
  lang_ar: 'العربية',

  form_card_title: 'Configurez Votre Vidéo',
  form_card_subtitle: 'Remplissez les champs ci-dessous',

  field_topic_label: 'Sujet de la Vidéo',
  field_topic_placeholder:
    'ex. Les Derniers Jours de l\'Empire Romain, Les Origines de Bitcoin, L\'Effet Dunning-Kruger...',
  field_platform_label: 'Plateforme',
  field_length_label: 'Durée de la Vidéo',
  field_niche_label: 'Style de Niche',
  field_tone_label: 'Ton',

  length_1min_main: '~1 min',
  length_1min_sub: 'Shorts / Accroche',
  length_3min_main: '~3 min',
  length_3min_sub: 'Format moyen',
  length_810min_main: '8–10 min',
  length_810min_sub: 'Analyse approfondie',

  tone_cinematic_desc: 'Dramatique • Documentaire • Épique',
  tone_conversational_desc: 'Chaleureux • Accessible • Amical',
  tone_dark_desc: 'Déstabilisant • Lent • Tendu',
  tone_energetic_desc: 'Intense • Percutant • Rapide',

  btn_generate: 'Générer le Pack de Production',
  btn_generating: 'Génération du Pack de Production...',
  form_incomplete_hint: 'Remplissez tous les champs pour débloquer votre pack',

  loading_title: 'Construction de Votre Pack de Production',
  loading_subtitle: 'Rédaction des scripts, création des prompts, génération du SEO...',

  result_new_video: 'Nouvelle Vidéo',
  result_start_over: 'Recommencer',
  result_generate_another: 'Générer un Autre Pack Vidéo',
  stat_scenes: 'Scènes',
  stat_seo_titles: 'Titres SEO',
  stat_thumbnails: 'Miniatures',
  stat_followups: 'Suites',

  tab_script: 'Script',
  tab_voiceover: 'Voix Off',
  tab_srt: 'Sous-titres',
  tab_seo: 'Pack SEO',
  tab_thumbnails: 'Miniatures',
  tab_followup: 'Idées & Checklist',

  script_section_title: 'Script Optimisé pour la Rétention',
  script_section_subtitle: 'Découpage scène par scène avec direction visuelle',
  script_scenes_count: '{n} scènes • Cliquez sur une scène pour l\'agrandir',
  script_copy_full: 'Copier le Script Complet',
  script_copy_scene: 'Copier la Scène',
  label_script: 'Script',
  label_stock: 'Recherche Stock',
  label_ai_prompt: 'Prompt Image IA',
  label_text_overlay: 'Texte en Surimpression',
  label_voice_note: 'Note du Directeur Vocal',
  copy_btn: 'Copier',
  copied_btn: 'Copié !',

  vo_section_title: 'Guide de Voix Off',
  vo_section_subtitle: 'Ton, rythme et balisage SSML pour VO humaine ou IA',
  vo_tip_setup_title: 'Configuration d\'Enregistrement',
  vo_tip_setup_body:
    'Traitez votre pièce : enregistrez dans un placard avec des vêtements suspendus ou utilisez un filtre de réflexion. Visez -60 dB de bruit de fond.',
  vo_tip_ai_title: 'ElevenLabs IA',
  vo_tip_ai_body:
    'Collez le SSML dans ElevenLabs → voix Adam ou Antoni → Stabilité 0,45, Similarité 0,75 pour de meilleurs résultats.',
  vo_tip_master_title: 'Masterisation',
  vo_tip_master_body:
    'Ciblez -14 LUFS (YouTube), -16 LUFS (Podcast). Utilisez iZotope RX ou Auphonic pour supprimer le bruit automatiquement.',
  vo_tone_label: 'Direction du Ton',
  vo_pacing_label: 'Guide de Rythme',
  vo_ssml_label: 'Balisage SSML de l\'Accroche',
  vo_ssml_copy: 'Copier le SSML',
  vo_ssml_hint:
    '💡 Collez ceci dans ElevenLabs, Google TTS ou Azure Cognitive Services pour une génération de voix IA avec l\'emphase appropriée.',

  srt_section_title: 'Fichier de Sous-titres SRT',
  srt_section_subtitle: 'Légendes prêtes à l\'upload pour YouTube, TikTok et plus',
  srt_stat_blocks: 'Blocs de Sous-titres',
  srt_stat_lines: 'Lignes Totales',
  srt_stat_format: 'Format',
  srt_youtube_label: '▶ YouTube',
  srt_youtube_step: 'Upload → Sous-titres → Ajouter → Uploader le fichier (.srt)',
  srt_tiktok_label: '♪ TikTok',
  srt_tiktok_step: 'Modifier la vidéo → Légendes → Uploader SRT → Vérifier la synchro',
  srt_copy: 'Copier le SRT',
  srt_download: 'Télécharger le fichier .srt',
  srt_preview_label: 'Aperçu SRT',
  srt_more_lines: '\n\n... (plus de lignes ci-dessous — téléchargez pour voir le fichier complet)',

  seo_section_title: 'Pack SEO',
  seo_section_subtitle: '5 options de titre, description, tags et hashtags',
  seo_titles_label: '📌 5 Options de Titre (Testez-les en A/B)',
  seo_copy_selected: 'Copier la Sélection',
  seo_best_performer: 'Meilleure Performance',
  seo_ab_tip:
    '💡 Conseil pro : testez les titres en A/B avec TubeBuddy ou faites des sondages dans votre onglet communauté avant d\'uploader.',
  seo_description_label: '📝 Description de la Vidéo',
  seo_copy_description: 'Copier la Description',
  seo_tags_label: '🏷️ Tags SEO',
  seo_copy_tags: 'Copier Tous les Tags',
  seo_hashtags_label: '# Hashtags',
  seo_copy_hashtags: 'Copier les Hashtags',

  thumb_section_title: '3 Concepts de Miniatures',
  thumb_section_subtitle: 'Prompts d\'image IA + direction de la couche de texte',
  thumb_intro:
    'Générez ces images avec Midjourney v6, DALL-E 3 ou Adobe Firefly. Ajoutez ensuite le texte dans Canva ou Photoshop. Ciblez 1280×720 px à moins de 2 Mo.',
  thumb_ai_prompt_label: '🎨 Prompt Image IA',
  thumb_text_label: '✍️ Direction de la Couche de Texte',
  thumb_copy_prompt: 'Copier le Prompt',
  thumb_tools_title: '🛠 Outils de Miniatures Recommandés',
  thumb_concept: 'Concept {n}',
  thumb_size_hint: '16:9 → 1280 × 720 px',

  followup_section_title: 'Idées de Suivi & Checklist de Production',
  followup_section_subtitle: '5 idées de vidéos + checklist de production interactive',
  followup_ideas_label: '5 Idées de Vidéos de Suivi',
  followup_playlist_tip:
    '💡 Uploadez-les en tant que série de playlist pour renforcer l\'autorité de votre chaîne.',
  checklist_label: '✅ Checklist de Production',
  checklist_done_count: '{done} / {total} terminés',
  checklist_all_done: '🎉',
  checklist_all_done_sub: 'Tout est prêt ! Il est temps de publier.',

  footer_line1: 'FacelessPro — Générateur de Pack de Production Vidéo IA',
  footer_line2:
    'Scripts optimisés pour la rétention • Prompts prêts à coller • Checklists prêtes à l\'emploi',
};

const ar: Translations = {
  header_badge: 'مساعد إنتاج مدعوم بالذكاء الاصطناعي',
  header_title_faceless: 'فيسلس',
  header_title_pro: 'برو',
  header_subtitle:
    'أدخل موضوع الفيديو. احصل على حزمة إنتاج كاملة في ثوانٍ — السكريبت، دليل الصوت، الترجمة، السيو، المصغرات والمزيد.',

  lang_en: 'English',
  lang_fr: 'Français',
  lang_ar: 'العربية',

  form_card_title: 'اضبط إعدادات الفيديو',
  form_card_subtitle: 'أكمل الحقول أدناه',

  field_topic_label: 'موضوع الفيديو',
  field_topic_placeholder:
    'مثال: الأيام الأخيرة للإمبراطورية الرومانية، أصول البيتكوين المظلمة، تأثير دانينج-كروجر...',
  field_platform_label: 'المنصة',
  field_length_label: 'مدة الفيديو',
  field_niche_label: 'نوع المحتوى',
  field_tone_label: 'النبرة',

  length_1min_main: '~١ دقيقة',
  length_1min_sub: 'شورتس / خطاف',
  length_3min_main: '~٣ دقائق',
  length_3min_sub: 'متوسط',
  length_810min_main: '٨-١٠ دقائق',
  length_810min_sub: 'تحليل معمّق',

  tone_cinematic_desc: 'دراماتيكي • وثائقي • ملحمي',
  tone_conversational_desc: 'دافئ • قريب • ودي',
  tone_dark_desc: 'مقلق • بطيء الحرق • متوتر',
  tone_energetic_desc: 'مكثف • ضربات قوية • سريع',

  btn_generate: 'توليد حزمة الإنتاج',
  btn_generating: 'جارٍ توليد حزمة الإنتاج...',
  form_incomplete_hint: 'أكمل جميع الحقول لفتح حزمة الإنتاج',

  loading_title: 'بناء حزمة الإنتاج الخاصة بك',
  loading_subtitle: 'كتابة السكريبتات، صياغة البرومبتات، توليد السيو...',

  result_new_video: 'فيديو جديد',
  result_start_over: 'البدء من جديد',
  result_generate_another: 'توليد حزمة فيديو أخرى',
  stat_scenes: 'مشاهد',
  stat_seo_titles: 'عناوين سيو',
  stat_thumbnails: 'مصغرات',
  stat_followups: 'أفكار متابعة',

  tab_script: 'السكريبت',
  tab_voiceover: 'الصوت',
  tab_srt: 'الترجمة',
  tab_seo: 'حزمة السيو',
  tab_thumbnails: 'المصغرات',
  tab_followup: 'الأفكار والقائمة',

  script_section_title: 'سكريبت محسّن للاحتفاظ بالمشاهدين',
  script_section_subtitle: 'تفصيل مشهد بمشهد مع التوجيه البصري',
  script_scenes_count: '{n} مشاهد • اضغط على أي مشهد للتوسيع',
  script_copy_full: 'نسخ السكريبت الكامل',
  script_copy_scene: 'نسخ المشهد',
  label_script: 'السكريبت',
  label_stock: 'استعلام الفيديو المخزون',
  label_ai_prompt: 'برومبت الصورة الذكية',
  label_text_overlay: 'نص الشاشة',
  label_voice_note: 'ملاحظة المخرج الصوتي',
  copy_btn: 'نسخ',
  copied_btn: 'تم النسخ!',

  vo_section_title: 'دليل التعليق الصوتي',
  vo_section_subtitle: 'النبرة والإيقاع وبيانات SSML للصوت البشري أو الاصطناعي',
  vo_tip_setup_title: 'إعداد التسجيل',
  vo_tip_setup_body:
    'عالج غرفتك: سجّل داخل خزانة بها ملابس معلقة أو استخدم فلتر انعكاس. استهدف مستوى ضوضاء -60 ديسيبل.',
  vo_tip_ai_title: 'ElevenLabs AI',
  vo_tip_ai_body:
    'الصق SSML في ElevenLabs ← صوت Adam أو Antoni ← الاستقرار 0.45، التشابه 0.75 للحصول على أفضل النتائج.',
  vo_tip_master_title: 'الماسترينج',
  vo_tip_master_body:
    'استهدف -14 LUFS ليوتيوب، -16 LUFS للبودكاست. استخدم iZotope RX أو Auphonic لإزالة الضوضاء تلقائياً.',
  vo_tone_label: 'توجيه النبرة',
  vo_pacing_label: 'دليل الإيقاع',
  vo_ssml_label: 'ترميز SSML للخطاف',
  vo_ssml_copy: 'نسخ SSML',
  vo_ssml_hint:
    '💡 الصق هذا في ElevenLabs أو Google TTS أو Azure Cognitive Services لتوليد الصوت الاصطناعي بتشديد مناسب.',

  srt_section_title: 'ملف الترجمة SRT',
  srt_section_subtitle: 'ترجمات جاهزة للرفع على يوتيوب وتيك توك وغيرها',
  srt_stat_blocks: 'كتل الترجمة',
  srt_stat_lines: 'إجمالي الأسطر',
  srt_stat_format: 'التنسيق',
  srt_youtube_label: '▶ يوتيوب',
  srt_youtube_step: 'رفع ← الترجمات ← إضافة ← رفع الملف (.srt)',
  srt_tiktok_label: '♪ تيك توك',
  srt_tiktok_step: 'تعديل الفيديو ← التسميات التوضيحية ← رفع SRT ← مراجعة التزامن',
  srt_copy: 'نسخ SRT',
  srt_download: 'تحميل ملف .srt',
  srt_preview_label: 'معاينة SRT',
  srt_more_lines: '\n\n... (أسطر إضافية — قم بالتحميل لرؤية الملف الكامل)',

  seo_section_title: 'حزمة السيو',
  seo_section_subtitle: '٥ خيارات عنوان، وصف، وسوم وهاشتاقات',
  seo_titles_label: '📌 ٥ خيارات للعنوان (اختبرها A/B)',
  seo_copy_selected: 'نسخ المحدد',
  seo_best_performer: 'الأفضل أداءً',
  seo_ab_tip:
    '💡 نصيحة احترافية: اختبر العناوين A/B مع TubeBuddy أو أجرِ استطلاعات في تبويب مجتمعك قبل الرفع.',
  seo_description_label: '📝 وصف الفيديو',
  seo_copy_description: 'نسخ الوصف',
  seo_tags_label: '🏷️ وسوم السيو',
  seo_copy_tags: 'نسخ كل الوسوم',
  seo_hashtags_label: '# الهاشتاقات',
  seo_copy_hashtags: 'نسخ الهاشتاقات',

  thumb_section_title: '٣ مفاهيم للمصغرات',
  thumb_section_subtitle: 'برومبتات الصورة الذكية + توجيه طبقة النص',
  thumb_intro:
    'ولّد هذه الصور باستخدام Midjourney v6 أو DALL-E 3 أو Adobe Firefly. ثم أضف النص في Canva أو Photoshop. استهدف 1280×720 بكسل بحجم أقل من 2 ميجابايت.',
  thumb_ai_prompt_label: '🎨 برومبت الصورة الذكية',
  thumb_text_label: '✍️ توجيه طبقة النص',
  thumb_copy_prompt: 'نسخ البرومبت',
  thumb_tools_title: '🛠 أدوات المصغرات المُوصى بها',
  thumb_concept: 'مفهوم {n}',
  thumb_size_hint: '16:9 ← 1280 × 720 بكسل',

  followup_section_title: 'أفكار المتابعة وقائمة التحقق',
  followup_section_subtitle: '٥ أفكار فيديو + قائمة إنتاج تفاعلية',
  followup_ideas_label: '٥ أفكار لفيديوهات المتابعة',
  followup_playlist_tip:
    '💡 ارفعها كسلسلة قائمة تشغيل لبناء سلطة قناتك بشكل متراكم.',
  checklist_label: '✅ قائمة تحقق الإنتاج',
  checklist_done_count: '{done} / {total} مكتمل',
  checklist_all_done: '🎉',
  checklist_all_done_sub: 'انتهيت من كل شيء! حان وقت النشر.',

  footer_line1: 'فيسلس برو — مولّد حزمة إنتاج الفيديو بالذكاء الاصطناعي',
  footer_line2:
    'سكريبتات محسّنة للاحتفاظ • برومبتات جاهزة للصق • قوائم تحقق جاهزة للشحن',
};

export const translations: Record<Language, Translations> = { en, fr, ar };

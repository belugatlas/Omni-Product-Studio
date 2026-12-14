export type EuLangCode = 'fr' | 'en' | 'es' | 'de' | 'it' | 'pt' | 'nl' | 'pl';

export interface EuLanguageInfo {
  code: EuLangCode;
  shortLabel: string;
  nativeName: string;
  countryHint: string;
}

export const EU_LANGUAGES: EuLanguageInfo[] = [
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français', countryHint: 'EU · FR / BE / LU' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English', countryHint: 'EU · IE / MT / INTL' },
  { code: 'es', shortLabel: 'ES', nativeName: 'Español', countryHint: 'EU · ES' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch', countryHint: 'EU · DE / AT' },
  { code: 'it', shortLabel: 'IT', nativeName: 'Italiano', countryHint: 'EU · IT' },
  { code: 'pt', shortLabel: 'PT', nativeName: 'Português', countryHint: 'EU · PT' },
  { code: 'nl', shortLabel: 'NL', nativeName: 'Nederlands', countryHint: 'EU · NL / BE' },
  { code: 'pl', shortLabel: 'PL', nativeName: 'Polski', countryHint: 'EU · PL' },
];

export interface SuggestionTranslation {
  label: string;
  prompt: string;
  description: string;
}

export interface StudioTranslations {
  htmlLang: string;
  brandTitle: string;
  navProduct: string;
  navAtmosphere: string;
  navStage: string;
  euLanguageLabel: string;
  euBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  resetSession: string;
  productSectionTitle: string;
  atmosphereSectionTitle: string;
  stepPrefixProduct: string;
  stepPrefixAtmosphere: string;
  tabReferenceImage: string;
  tabDirectScene: string;
  directSceneLabel: string;
  directScenePlaceholder: string;
  directSceneHint: string;
  directSceneReady: string;
  placeholderProduct: string;
  placeholderAtmosphere: string;
  suggestionsLabel: string;
  generateProductBtn: string;
  generateAtmosphereBtn: string;
  generatingBtn: string;
  orUploadOwn: string;
  dropzoneText: string;
  resetAndNew: string;
  removeImageAria: string;
  promptRequiredError: string;
  generateImageError: string;
  uploadProcessError: string;
  uploadedReferenceDesc: string;
  submitReelBtn: string;
  generatingVideoBtn: string;
  hintGenerating: string;
  hintMissingBoth: string;
  hintMissingProduct: string;
  hintMissingAtmosphere: string;
  stageTitle: string;
  stageIdleTitle: string;
  stageIdleSubtitle: string;
  stageStep1Title: string;
  stageStep1Desc: string;
  stageStep2Title: string;
  stageStep2Desc: string;
  stageStep3Title: string;
  stageStep3Desc: string;
  statusGeneratingAtmosphere: string;
  statusGeneratingPrompt: string;
  statusGeneratingVideo: string;
  statusVideoReady: string;
  statusIdle: string;
  previousVersions: string;
  editBtn: string;
  downloadBtnAria: string;
  downloadBtnTitle: string;
  editPlaceholder: string;
  submitEditBtn: string;
  cancelBtn: string;
  referenceInputsLabel: string;
  promptToggleLabel: string;
  footerRights: string;
  footerPolicyLink: string;
  footerTrainingPrefix: string;
  footerTermsLink: string;
  logPolling: string;
  logTimedOut: string;
  logStatusFailed: string;
  logRenderComplete: string;
  logRenderFailed: string;
  logAnalyzing: string;
  logGeneratingAtmo: string;
  logWritingImagePrompt: string;
  logRenderingAtmo: string;
  logAtmoReady: string;
  logWritingVideoPrompt: string;
  logPromptComplete: string;
  logInitVideo: string;
  logTransmittingVideo: string;
  logInteractionCreated: string;
  logEditCreated: string;
  products: Record<string, SuggestionTranslation>;
  atmospheres: Record<string, SuggestionTranslation>;
}

export const TRANSLATIONS: Record<EuLangCode, StudioTranslations> = {
  fr: {
    htmlLang: 'fr',
    brandTitle: 'Omni Product Studio',
    navProduct: 'Produit',
    navAtmosphere: 'Atmosphère',
    navStage: 'Rendu',
    euLanguageLabel: 'Langue UE',
    euBadge: 'Europe',
    heroTitle: 'Studio Vidéo Produit',
    heroSubtitle: 'Transformez vos visuels produits en séquences cinématographiques.',
    resetSession: 'Réinitialiser',
    productSectionTitle: 'Visuel Produit',
    atmosphereSectionTitle: 'Atmosphère & Décor',
    stepPrefixProduct: '01',
    stepPrefixAtmosphere: '02',
    tabReferenceImage: 'Image',
    tabDirectScene: 'Scène directe',
    directSceneLabel: 'Décrivez la mise en scène souhaitée',
    directScenePlaceholder: 'Ex : « bloc d’obsidienne noire sous un faisceau bleu cobalt, reflets doux »…',
    directSceneHint: 'L’atmosphère sera générée automatiquement lors du lancement du rendu vidéo.',
    directSceneReady: 'Scène prête pour la génération',
    placeholderProduct: 'Décrivez le produit souhaité (ex : « un flacon en verre fumé minimaliste »)…',
    placeholderAtmosphere: 'Décrivez l’ambiance souhaitée (ex : « socle en pierre sombre sous lumière rasante »)…',
    suggestionsLabel: 'Suggestions',
    generateProductBtn: 'Générer le produit',
    generateAtmosphereBtn: 'Générer l’atmosphère',
    generatingBtn: 'Génération…',
    orUploadOwn: 'ou importer votre image',
    dropzoneText: 'Déposez une photo ou cliquez pour parcourir',
    resetAndNew: 'Changer d’image',
    removeImageAria: 'Supprimer l’image',
    promptRequiredError: 'Veuillez saisir ou sélectionner une description.',
    generateImageError: 'Impossible de générer l’image. Veuillez réessayer.',
    uploadProcessError: 'Impossible de traiter le fichier importé.',
    uploadedReferenceDesc: 'Photo de référence importée',
    submitReelBtn: 'Lancer le rendu vidéo',
    generatingVideoBtn: 'Rendu en cours…',
    hintGenerating: 'Génération de la vidéo en cours — veuillez patienter',
    hintMissingBoth: 'Ajoutez un produit et une atmosphère pour démarrer',
    hintMissingProduct: 'Ajoutez une image produit pour démarrer',
    hintMissingAtmosphere: 'Ajoutez une atmosphère ou une scène pour démarrer',
    stageTitle: 'Moniteur de Production',
    stageIdleTitle: 'En attente de rendu',
    stageIdleSubtitle: 'Configurez votre produit et votre décor à gauche pour composer un reel haute précision.',
    stageStep1Title: '01. Produit',
    stageStep1Desc: 'Importez ou générez la référence produit.',
    stageStep2Title: '02. Atmosphère',
    stageStep2Desc: 'Choisissez un décor ou décrivez une scène.',
    stageStep3Title: '03. Réalisation',
    stageStep3Desc: 'Générez et affinez chaque version du film.',
    statusGeneratingAtmosphere: 'Création de l’atmosphère',
    statusGeneratingPrompt: 'Écriture du découpage',
    statusGeneratingVideo: 'Rendu vidéo en cours',
    statusVideoReady: 'Séquence prête',
    statusIdle: 'Prêt',
    previousVersions: 'Versions',
    editBtn: 'Éditer',
    downloadBtnAria: 'Télécharger la version',
    downloadBtnTitle: 'Télécharger la vidéo',
    editPlaceholder: 'Décrivez vos ajustements (ex : « lumière plus froide », « orbite lente », « changer le fond »)…',
    submitEditBtn: 'Appliquer la retouche',
    cancelBtn: 'Annuler',
    referenceInputsLabel: 'Sources de référence',
    promptToggleLabel: 'Directive cinématographique',
    footerRights: 'En utilisant cette fonctionnalité, vous confirmez disposer des droits nécessaires sur les contenus importés. Ne générez aucun contenu portant atteinte aux droits de propriété intellectuelle ou à la vie privée. Votre utilisation est soumise à notre',
    footerPolicyLink: 'Politique d’utilisation interdite',
    footerTrainingPrefix: 'Veuillez noter que les éléments importés peuvent être utilisés pour améliorer les produits et services Google conformément aux',
    footerTermsLink: 'conditions d’utilisation',
    logPolling: 'Suivi du rendu Omni en cours…',
    logTimedOut: 'Délai dépassé lors de l’attente du rendu.',
    logStatusFailed: 'Échec de vérification du rendu',
    logRenderComplete: 'Rendu terminé. Flux vidéo prêt.',
    logRenderFailed: 'Le moteur Omni a signalé un échec.',
    logAnalyzing: 'Analyse des images de référence…',
    logGeneratingAtmo: 'Génération de l’atmosphère :',
    logWritingImagePrompt: 'Rédaction du prompt visuel (Flash Lite)…',
    logRenderingAtmo: 'Rendu du décor (Nano Banana 2 Lite)…',
    logAtmoReady: 'Atmosphère prête.',
    logWritingVideoPrompt: 'Traduction en découpage cinématographique…',
    logPromptComplete: 'Découpage validé.',
    logInitVideo: 'Initialisation du pipeline vidéo Omni…',
    logTransmittingVideo: 'Transmission des références vers Omni…',
    logInteractionCreated: 'Session de rendu créée.',
    logEditCreated: 'Retouche envoyée au moteur Omni.',
    products: {
      mug: {
        label: 'Tasse Artisanale',
        prompt: 'Une tasse artisanale en céramique avec glaçure dégradée et large anse parfaitement ronde, photographie produit de studio',
        description: 'Tasse en céramique artisanale avec glaçure dégradée et large anse circulaire.',
      },
      colorful_mug: {
        label: 'Tasse Colorée',
        prompt: 'Une tasse à café en céramique peinte à la main aux motifs colorés éclatants sur surface épurée, photographie produit de studio',
        description: 'Tasse à café en céramique peinte à la main aux teintes vives.',
      },
      perfume: {
        label: 'Flacon de Parfum',
        prompt: 'Un flacon de parfum de luxe en verre sculpté orné de minéraux sodalite et malachite, photographie produit de studio',
        description: 'Flacon de parfum sculptural « Nerelle » orné de minéraux sodalite et malachite.',
      },
      sneaker: {
        label: 'Sneaker Technique',
        prompt: 'Une sneaker de course de luxe à semelle modulaire sculpturale avec empiècements en daim nubuck et mesh, photographie produit de studio',
        description: 'Basket de course haut de gamme à semelle sculpturale, daim nubuck et mesh.',
      },
    },
    atmospheres: {
      marble_plinth: {
        label: 'Socle en Marbre',
        prompt: 'Un socle en marbre de Carrare immaculé devant un fond sauge doux, lumière solaire directionnelle et ombres légères',
        description: 'Luxe minimaliste : socle en marbre de Carrare devant un fond sauge doux, lumière directionnelle.',
      },
      travertine_blocks: {
        label: 'Blocs Travertin',
        prompt: 'Blocs géométriques en travertin poreux formant un podium sous un ciel bleu azur éclatant, ombres tamisées de feuillage',
        description: 'Podium géométrique en travertin poreux sous ciel azur avec ombres de feuillage.',
      },
      plaster_palm: {
        label: 'Plâtre & Palmier',
        prompt: 'Angle architectural en plâtre poli baigné de soleil avec sol légèrement rosé et silhouettes nettes de palmes',
        description: 'Enduit minéral baigné de soleil doré et silhouettes de palmes nettes.',
      },
      concrete_wall: {
        label: 'Mur Béton Brut',
        prompt: 'Scène minimaliste devant un mur en béton brut architectural aux textures subtiles avec éclairage latéral dramatique',
        description: 'Mur en béton architectural brut avec textures industrielles et éclairage latéral.',
      },
    },
  },
  en: {
    htmlLang: 'en',
    brandTitle: 'Omni Product Studio',
    navProduct: 'Product',
    navAtmosphere: 'Atmosphere',
    navStage: 'Stage',
    euLanguageLabel: 'EU Language',
    euBadge: 'Europe',
    heroTitle: 'Cinematic Product Reels',
    heroSubtitle: 'Turn static product visuals into architectural motion shots.',
    resetSession: 'Reset',
    productSectionTitle: 'Product Visual',
    atmosphereSectionTitle: 'Atmosphere & Set',
    stepPrefixProduct: '01',
    stepPrefixAtmosphere: '02',
    tabReferenceImage: 'Image',
    tabDirectScene: 'Direct Scene',
    directSceneLabel: 'Describe your scene directly',
    directScenePlaceholder: 'e.g. "black obsidian plinth under cool cobalt spotlight, crisp shadows"…',
    directSceneHint: 'The atmosphere will be rendered automatically when you launch video generation.',
    directSceneReady: 'Direct scene ready for render',
    placeholderProduct: 'Describe the desired product (e.g. "a smoked glass bottle with brushed aluminum cap")…',
    placeholderAtmosphere: 'Describe the desired atmosphere (e.g. "dark slate pedestal with crisp side light")…',
    suggestionsLabel: 'Suggestions',
    generateProductBtn: 'Generate product image',
    generateAtmosphereBtn: 'Generate atmosphere image',
    generatingBtn: 'Generating…',
    orUploadOwn: 'or upload your own image',
    dropzoneText: 'Drop reference photo or click to browse',
    resetAndNew: 'Replace image',
    removeImageAria: 'Remove image',
    promptRequiredError: 'Please write or select a description first.',
    generateImageError: 'Failed to generate image. Please try again.',
    uploadProcessError: 'Failed to process uploaded file.',
    uploadedReferenceDesc: 'Uploaded reference photo',
    submitReelBtn: 'Generate Reel',
    generatingVideoBtn: 'Generating…',
    hintGenerating: 'Generating your video — please wait',
    hintMissingBoth: 'Add a product image and an atmosphere to start',
    hintMissingProduct: 'Add a product image to start',
    hintMissingAtmosphere: 'Add an atmosphere or scene prompt to start',
    stageTitle: 'Production Stage',
    stageIdleTitle: 'Awaiting render',
    stageIdleSubtitle: 'Configure your product reference and scene on the left to compose a high-craft video reel.',
    stageStep1Title: '01. Product',
    stageStep1Desc: 'Upload or generate your hero product frame.',
    stageStep2Title: '02. Atmosphere',
    stageStep2Desc: 'Select a backdrop or describe a lighting cue.',
    stageStep3Title: '03. Direction',
    stageStep3Desc: 'Render your sequence and iterate with edits.',
    statusGeneratingAtmosphere: 'Generating atmosphere',
    statusGeneratingPrompt: 'Writing prompt',
    statusGeneratingVideo: 'Rendering video',
    statusVideoReady: 'Reel ready',
    statusIdle: 'Standby',
    previousVersions: 'Versions',
    editBtn: 'Edit',
    downloadBtnAria: 'Download version',
    downloadBtnTitle: 'Download video',
    editPlaceholder: 'Describe your changes (e.g. "warmer lighting", "slow orbit", "swap the backdrop")…',
    submitEditBtn: 'Submit Edit',
    cancelBtn: 'Cancel',
    referenceInputsLabel: 'Reference Inputs',
    promptToggleLabel: 'Cinematic Directive',
    footerRights: 'By using this feature, you confirm that you have the necessary rights to any content you upload. Do not generate content that infringes intellectual property or privacy rights. Your use is subject to our',
    footerPolicyLink: 'Prohibited Use Policy',
    footerTrainingPrefix: 'Please note that uploads may be used to develop and improve Google products and services in accordance with our',
    footerTermsLink: 'terms',
    logPolling: 'Polling Omni for render status…',
    logTimedOut: 'Polling timed out waiting for render.',
    logStatusFailed: 'Render status check failed',
    logRenderComplete: 'Render complete. Stream ready.',
    logRenderFailed: 'Omni backend reported FAILED state.',
    logAnalyzing: 'Analyzing reference images…',
    logGeneratingAtmo: 'Generating atmosphere:',
    logWritingImagePrompt: 'Writing image prompt (Flash Lite)…',
    logRenderingAtmo: 'Rendering atmosphere (Nano Banana 2 Lite)…',
    logAtmoReady: 'Atmosphere image ready.',
    logWritingVideoPrompt: 'Translating into cinematic directive…',
    logPromptComplete: 'Directive ready.',
    logInitVideo: 'Initializing Omni Video pipeline…',
    logTransmittingVideo: 'Transmitting payloads to Omni…',
    logInteractionCreated: 'Render session created.',
    logEditCreated: 'Edit instruction transmitted.',
    products: {
      mug: {
        label: 'Artisan Mug',
        prompt: 'An elegant artisan ceramic mug with a gradient glaze and a large perfectly round handle, studio product photography',
        description: 'Artisan ceramic mug with a gradient glaze featuring a large round handle.',
      },
      colorful_mug: {
        label: 'Colorful Mug',
        prompt: 'A vibrant colorful hand-painted ceramic coffee mug on a clean surface, studio product photography',
        description: 'Vibrant hand-painted ceramic coffee mug.',
      },
      perfume: {
        label: 'Perfume Bottle',
        prompt: 'A luxury ornate glass perfume bottle with sodalite and malachite minerals, studio product photography',
        description: "Ornate glass perfume bottle 'Nerelle' with sodalite and malachite minerals.",
      },
      sneaker: {
        label: 'Running Sneaker',
        prompt: 'A premium luxury running sneaker with a sculptural modular sole, suede and mesh panels, studio product photography',
        description: 'Luxury running sneaker with sculptural modular sole, suede and mesh panels.',
      },
    },
    atmospheres: {
      marble_plinth: {
        label: 'Marble Plinth',
        prompt: 'A pristine Carrara marble plinth resting against a soft sage green backdrop, warm directional sunlight with soft shadows',
        description: 'Carrara marble plinth against a soft sage backdrop with crisp directional sunlight.',
      },
      travertine_blocks: {
        label: 'Travertine Blocks',
        prompt: 'Warm porous travertine blocks creating a structured geometric podium under a brilliant azure sky, soft dappled leaf shadows',
        description: 'Porous travertine podium under an azure sky with soft dappled leaf shadows.',
      },
      plaster_palm: {
        label: 'Plaster & Palm',
        prompt: 'A warm sun-drenched polished plaster corner with a soft rose-tinted floor and crisp palm frond silhouettes casting dramatic shadows',
        description: 'Sun-drenched polished plaster corner with palm silhouettes at golden hour.',
      },
      concrete_wall: {
        label: 'Concrete Wall',
        prompt: 'A minimalist scene with a clean raw concrete wall background and subtle industrial textures, dramatic side-lighting',
        description: 'Minimalist raw concrete wall with subtle industrial texture and dramatic side-lighting.',
      },
    },
  },
  es: {
    htmlLang: 'es',
    brandTitle: 'Omni Product Studio',
    navProduct: 'Producto',
    navAtmosphere: 'Atmósfera',
    navStage: 'Escena',
    euLanguageLabel: 'Idioma UE',
    euBadge: 'Europa',
    heroTitle: 'Estudio de Video Producto',
    heroSubtitle: 'Transforma imágenes estáticas en secuencias cinematográficas.',
    resetSession: 'Reiniciar',
    productSectionTitle: 'Imagen del Producto',
    atmosphereSectionTitle: 'Atmósfera y Entorno',
    stepPrefixProduct: '01',
    stepPrefixAtmosphere: '02',
    tabReferenceImage: 'Imagen',
    tabDirectScene: 'Escena directa',
    directSceneLabel: 'Describe la escena deseada',
    directScenePlaceholder: 'Ej.: «pedestal de obsidiana negra bajo foco azul cobalto, sombras nítidas»…',
    directSceneHint: 'La atmósfera se generará automáticamente al iniciar el renderizado del video.',
    directSceneReady: 'Escena lista para renderizar',
    placeholderProduct: 'Describe el producto deseado (ej.: «frasco de vidrio oscuro minimalista»)…',
    placeholderAtmosphere: 'Describe el ambiente deseado (ej.: «piedra oscura con luz lateral suave»)…',
    suggestionsLabel: 'Sugerencias',
    generateProductBtn: 'Generar producto',
    generateAtmosphereBtn: 'Generar atmósfera',
    generatingBtn: 'Generando…',
    orUploadOwn: 'o sube tu propia imagen',
    dropzoneText: 'Arrastra una foto o haz clic para explorar',
    resetAndNew: 'Cambiar imagen',
    removeImageAria: 'Eliminar imagen',
    promptRequiredError: 'Escribe o selecciona una descripción primero.',
    generateImageError: 'Error al generar la imagen. Inténtalo de nuevo.',
    uploadProcessError: 'No se pudo procesar el archivo subido.',
    uploadedReferenceDesc: 'Foto de referencia subida',
    submitReelBtn: 'Generar Video',
    generatingVideoBtn: 'Generando…',
    hintGenerating: 'Generando tu video — por favor espera',
    hintMissingBoth: 'Añade un producto y una atmósfera para empezar',
    hintMissingProduct: 'Añade una imagen de producto para empezar',
    hintMissingAtmosphere: 'Añade una atmósfera o escena para empezar',
    stageTitle: 'Monitor de Producción',
    stageIdleTitle: 'Esperando renderizado',
    stageIdleSubtitle: 'Configura el producto y el entorno a la izquierda para crear tu pieza audiovisual.',
    stageStep1Title: '01. Producto',
    stageStep1Desc: 'Sube o genera la referencia principal.',
    stageStep2Title: '02. Atmósfera',
    stageStep2Desc: 'Elige un fondo o describe la iluminación.',
    stageStep3Title: '03. Dirección',
    stageStep3Desc: 'Renderiza y perfecciona cada versión.',
    statusGeneratingAtmosphere: 'Creando atmósfera',
    statusGeneratingPrompt: 'Escribiendo guion',
    statusGeneratingVideo: 'Renderizando video',
    statusVideoReady: 'Video listo',
    statusIdle: 'En espera',
    previousVersions: 'Versiones',
    editBtn: 'Editar',
    downloadBtnAria: 'Descargar versión',
    downloadBtnTitle: 'Descargar video',
    editPlaceholder: 'Describe tus cambios (ej.: «iluminación más cálida», «órbita lenta»)...',
    submitEditBtn: 'Aplicar edición',
    cancelBtn: 'Cancelar',
    referenceInputsLabel: 'Imágenes de referencia',
    promptToggleLabel: 'Directiva cinematográfica',
    footerRights: 'Al usar esta función, confirmas que posees los derechos necesarios sobre el contenido que subas. No generes contenido que infrinja derechos de propiedad intelectual o privacidad. El uso está sujeto a nuestra',
    footerPolicyLink: 'Política de Uso Prohibido',
    footerTrainingPrefix: 'Ten en cuenta que los archivos subidos pueden utilizarse para mejorar productos y servicios de Google conforme a los',
    footerTermsLink: 'términos',
    logPolling: 'Consultando estado de renderizado Omni…',
    logTimedOut: 'Tiempo de espera agotado para el renderizado.',
    logStatusFailed: 'Error al verificar el estado',
    logRenderComplete: 'Renderizado completo. Video listo.',
    logRenderFailed: 'Omni informó de un error en el renderizado.',
    logAnalyzing: 'Analizando imágenes de referencia…',
    logGeneratingAtmo: 'Generando atmósfera:',
    logWritingImagePrompt: 'Redactando prompt visual (Flash Lite)…',
    logRenderingAtmo: 'Renderizando escenario (Nano Banana 2 Lite)…',
    logAtmoReady: 'Atmósfera lista.',
    logWritingVideoPrompt: 'Traduciendo a directiva cinematográfica…',
    logPromptComplete: 'Directiva completada.',
    logInitVideo: 'Iniciando canalización de video Omni…',
    logTransmittingVideo: 'Transmitiendo datos a Omni…',
    logInteractionCreated: 'Sesión de renderizado creada.',
    logEditCreated: 'Edición enviada a Omni.',
    products: {
      mug: {
        label: 'Taza Artesanal',
        prompt: 'Elegante taza de cerámica artesanal con esmalte degradado y asa circular amplia, fotografía de producto de estudio',
        description: 'Taza de cerámica artesanal con esmalte degradado y asa circular amplia.',
      },
      colorful_mug: {
        label: 'Taza Colorida',
        prompt: 'Vibrante taza de café de cerámica pintada a mano sobre superficie limpia, fotografía de producto de estudio',
        description: 'Taza de café de cerámica pintada a mano con colores vivos.',
      },
      perfume: {
        label: 'Frasco de Perfume',
        prompt: 'Lujoso frasco de perfume en vidrio esculpido con minerales de sodalita y malaquita, fotografía de producto de estudio',
        description: 'Frasco de perfume de lujo «Nerelle» con minerales de sodalita y malaquita.',
      },
      sneaker: {
        label: 'Zapatilla Running',
        prompt: 'Zapatilla deportiva de lujo con suela modular escultural y paneles de ante y malla, fotografía de producto de estudio',
        description: 'Zapatilla deportiva de lujo con suela modular escultural en ante y malla.',
      },
    },
    atmospheres: {
      marble_plinth: {
        label: 'Pedestal de Mármol',
        prompt: 'Pedestal impecable de mármol de Carrara frente a fondo verde salvia suave con luz solar cálida direccional',
        description: 'Pedestal de mármol de Carrara sobre fondo salvia suave con luz solar directa.',
      },
      travertine_blocks: {
        label: 'Bloques Travertino',
        prompt: 'Bloques de travertino poroso formando un podio geométrico bajo un cielo azul brillante con sombras suaves de hojas',
        description: 'Podio geométrico de travertino poroso bajo cielo azul con sombras de hojas.',
      },
      plaster_palm: {
        label: 'Yeso y Palma',
        prompt: 'Rincón de yeso pulido bañado por el sol con suelo rosado suave y siluetas definidas de hojas de palmera',
        description: 'Rincón de yeso pulido bañado por el sol con siluetas de palmera.',
      },
      concrete_wall: {
        label: 'Muro de Hormigón',
        prompt: 'Escena minimalista con muro de hormigón bruto, texturas industriales sutiles e iluminación lateral dramática',
        description: 'Escena minimalista con muro de hormigón bruto e iluminación lateral dramática.',
      },
    },
  },
  de: {
    htmlLang: 'de',
    brandTitle: 'Omni Product Studio',
    navProduct: 'Produkt',
    navAtmosphere: 'Atmosphäre',
    navStage: 'Bühne',
    euLanguageLabel: 'EU-Sprache',
    euBadge: 'Europa',
    heroTitle: 'Produktfilm-Studio',
    heroSubtitle: 'Verwandeln Sie statische Produktfotos in filmische Sequenzen.',
    resetSession: 'Zurücksetzen',
    productSectionTitle: 'Produktaufnahme',
    atmosphereSectionTitle: 'Atmosphäre & Kulisse',
    stepPrefixProduct: '01',
    stepPrefixAtmosphere: '02',
    tabReferenceImage: 'Bild',
    tabDirectScene: 'Direkte Szene',
    directSceneLabel: 'Gewünschte Szenerie beschreiben',
    directScenePlaceholder: 'z. B. „schwarzer Obsidiansockel unter kobaltblauem Licht, klare Schatten“…',
    directSceneHint: 'Die Atmosphäre wird beim Start des Videorenderings automatisch erstellt.',
    directSceneReady: 'Szene bereit für das Rendering',
    placeholderProduct: 'Produkt beschreiben (z. B. „dunkler Glasflakon mit Aluminiumverschluss“)…',
    placeholderAtmosphere: 'Atmosphäre beschreiben (z. B. „dunkler Steinsockel mit seitlichem Licht“)…',
    suggestionsLabel: 'Vorschläge',
    generateProductBtn: 'Produktbild erstellen',
    generateAtmosphereBtn: 'Atmosphäre erstellen',
    generatingBtn: 'Wird erstellt…',
    orUploadOwn: 'oder eigenes Bild hochladen',
    dropzoneText: 'Foto ablegen oder zum Durchsuchen klicken',
    resetAndNew: 'Bild ersetzen',
    removeImageAria: 'Bild entfernen',
    promptRequiredError: 'Bitte zuerst eine Beschreibung eingeben oder wählen.',
    generateImageError: 'Bildgenerierung fehlgeschlagen. Bitte erneut versuchen.',
    uploadProcessError: 'Hochgeladene Datei konnte nicht verarbeitet werden.',
    uploadedReferenceDesc: 'Hochgeladenes Referenzfoto',
    submitReelBtn: 'Video generieren',
    generatingVideoBtn: 'Wird generiert…',
    hintGenerating: 'Video wird gerendert — bitte warten',
    hintMissingBoth: 'Produktbild und Atmosphäre hinzufügen',
    hintMissingProduct: 'Produktbild hinzufügen',
    hintMissingAtmosphere: 'Atmosphäre oder Szene hinzufügen',
    stageTitle: 'Produktionsmonitor',
    stageIdleTitle: 'Bereit für das Rendering',
    stageIdleSubtitle: 'Wählen Sie links Ihr Produkt und das Licht-Setup, um einen hochwertigen Produktclip zu erzeugen.',
    stageStep1Title: '01. Produkt',
    stageStep1Desc: 'Referenzfoto hochladen oder generieren.',
    stageStep2Title: '02. Atmosphäre',
    stageStep2Desc: 'Kulisse wählen oder Lichtstimmung beschreiben.',
    stageStep3Title: '03. Regie',
    stageStep3Desc: 'Video rendern und per Bearbeitung verfeinern.',
    statusGeneratingAtmosphere: 'Atmosphäre wird erstellt',
    statusGeneratingPrompt: 'Regieanweisung entsteht',
    statusGeneratingVideo: 'Video wird gerendert',
    statusVideoReady: 'Video bereit',
    statusIdle: 'Bereit',
    previousVersions: 'Versionen',
    editBtn: 'Bearbeiten',
    downloadBtnAria: 'Version herunterladen',
    downloadBtnTitle: 'Video herunterladen',
    editPlaceholder: 'Änderungen beschreiben (z. B. „kühleres Licht“, „langsamer Orbit“)…',
    submitEditBtn: 'Bearbeitung senden',
    cancelBtn: 'Abbrechen',
    referenceInputsLabel: 'Referenzquellen',
    promptToggleLabel: 'Filmische Regieanweisung',
    footerRights: 'Durch die Nutzung bestätigen Sie, dass Sie über die erforderlichen Rechte an hochgeladenen Inhalten verfügen. Erstellen Sie keine Inhalte, die Urheber- oder Persönlichkeitsrechte verletzen. Die Nutzung unterliegt unserer',
    footerPolicyLink: 'Richtlinie zur unzulässigen Nutzung',
    footerTrainingPrefix: 'Bitte beachten Sie, dass hochgeladene Inhalte gemäß unseren',
    footerTermsLink: 'Nutzungsbedingungen',
    logPolling: 'Renderstatus wird bei Omni abgefragt…',
    logTimedOut: 'Zeitüberschreitung beim Warten auf das Rendering.',
    logStatusFailed: 'Statusabfrage fehlgeschlagen',
    logRenderComplete: 'Rendering abgeschlossen. Videostream bereit.',
    logRenderFailed: 'Omni-Backend meldete einen Fehler.',
    logAnalyzing: 'Referenzbilder werden analysiert…',
    logGeneratingAtmo: 'Atmosphäre wird generiert:',
    logWritingImagePrompt: 'Bild-Prompt wird verfasst (Flash Lite)…',
    logRenderingAtmo: 'Kulisse wird gerendert (Nano Banana 2 Lite)…',
    logAtmoReady: 'Atmosphärenbild bereit.',
    logWritingVideoPrompt: 'Übersetzung in filmische Anweisung…',
    logPromptComplete: 'Anweisung bereit.',
    logInitVideo: 'Omni-Videopipeline wird gestartet…',
    logTransmittingVideo: 'Daten werden an Omni übertragen…',
    logInteractionCreated: 'Rendersitzung erstellt.',
    logEditCreated: 'Bearbeitungsauftrag übermittelt.',
    products: {
      mug: {
        label: 'Keramiktasse',
        prompt: 'Elegante handgefertigte Keramiktasse mit Farbverlaufglasur und großem rundem Henkel, Studio-Produktfotografie',
        description: 'Handgefertigte Keramiktasse mit Farbverlaufglasur und großem rundem Henkel.',
      },
      colorful_mug: {
        label: 'Bunte Tasse',
        prompt: 'Lebhaft handbemalte Kaffeetasse aus Keramik auf sauberer Oberfläche, Studio-Produktfotografie',
        description: 'Lebhaft handbemalte Kaffeetasse aus Keramik.',
      },
      perfume: {
        label: 'Parfümflakon',
        prompt: 'Kunstvoller Luxus-Glasflakon mit Sodalith- und Malachit-Mineralien, Studio-Produktfotografie',
        description: 'Kunstvoller Glasflakon „Nerelle“ mit Sodalith- und Malachit-Mineralien.',
      },
      sneaker: {
        label: 'Laufschuh',
        prompt: 'Luxus-Laufschuh mit skulpturaler modularer Sohle sowie Wildleder- und Mesh-Einsätzen, Studio-Produktfotografie',
        description: 'Luxus-Laufschuh mit skulpturaler Sohle, Wildleder und Mesh-Einsätzen.',
      },
    },
    atmospheres: {
      marble_plinth: {
        label: 'Marmorsockel',
        prompt: 'Makelloser Carrara-Marmorsockel vor sanftem Salbeigrün-Hintergrund im gerichteten warmen Sonnenlicht',
        description: 'Carrara-Marmorsockel vor sanftem Salbeihintergrund im gerichteten Sonnenlicht.',
      },
      travertine_blocks: {
        label: 'Travertinblöcke',
        prompt: 'Warme poröse Travertinblöcke als geometrisches Podium unter strahlend azurblauem Himmel mit Blattschatten',
        description: 'Geometrisches Travertinpodium unter azurblauem Himmel mit sanften Blattschatten.',
      },
      plaster_palm: {
        label: 'Putz & Palme',
        prompt: 'Sonnendurchflutete polierte Putzecke mit zartrosafarbenem Boden und scharfen Palmenschatten',
        description: 'Sonnendurchflutete Putzecke mit klaren Palmenschatten zur goldenen Stunde.',
      },
      concrete_wall: {
        label: 'Betonwand',
        prompt: 'Minimalistische Szene mit roher Sichtbetonwand, feiner industrieller Textur und dramatischem Seitenlicht',
        description: 'Minimalistische Sichtbetonwand mit subtiler Struktur und dramatischem Seitenlicht.',
      },
    },
  },
  it: {
    htmlLang: 'it',
    brandTitle: 'Omni Product Studio',
    navProduct: 'Prodotto',
    navAtmosphere: 'Atmosfera',
    navStage: 'Scena',
    euLanguageLabel: 'Lingua UE',
    euBadge: 'Europa',
    heroTitle: 'Studio Video Prodotto',
    heroSubtitle: 'Trasforma foto statiche di prodotto in sequenze cinematografiche.',
    resetSession: 'Ripristina',
    productSectionTitle: 'Immagine Prodotto',
    atmosphereSectionTitle: 'Atmosfera & Set',
    stepPrefixProduct: '01',
    stepPrefixAtmosphere: '02',
    tabReferenceImage: 'Immagine',
    tabDirectScene: 'Scena diretta',
    directSceneLabel: 'Descrivi direttamente la scena',
    directScenePlaceholder: 'Es: «piedistallo in ossidiana nera sotto luce blu cobalto, ombre nitide»…',
    directSceneHint: 'L’atmosfera verrà generata automaticamente all’avvio del rendering video.',
    directSceneReady: 'Scena pronta per il rendering',
    placeholderProduct: 'Descrivi il prodotto desiderato (es. «flacone in vetro fumé minimalista»)…',
    placeholderAtmosphere: 'Descrivi l’atmosfera desiderata (es. «pietra scura con luce laterale netta»)…',
    suggestionsLabel: 'Suggerimenti',
    generateProductBtn: 'Genera prodotto',
    generateAtmosphereBtn: 'Genera atmosfera',
    generatingBtn: 'Generazione…',
    orUploadOwn: 'oppure carica la tua immagine',
    dropzoneText: 'Trascina una foto o clicca per sfogliare',
    resetAndNew: 'Cambia immagine',
    removeImageAria: 'Rimuovi immagine',
    promptRequiredError: 'Inserisci o seleziona prima una descrizione.',
    generateImageError: 'Errore nella generazione dell’immagine. Riprova.',
    uploadProcessError: 'Impossibile elaborare il file caricato.',
    uploadedReferenceDesc: 'Foto di riferimento caricata',
    submitReelBtn: 'Genera Video',
    generatingVideoBtn: 'Generazione…',
    hintGenerating: 'Generazione del video in corso — attendi',
    hintMissingBoth: 'Aggiungi un prodotto e un’atmosfera per iniziare',
    hintMissingProduct: 'Aggiungi un’immagine del prodotto per iniziare',
    hintMissingAtmosphere: 'Aggiungi un’atmosfera o una scena per iniziare',
    stageTitle: 'Monitor di Produzione',
    stageIdleTitle: 'In attesa di rendering',
    stageIdleSubtitle: 'Configura prodotto e scenografia a sinistra per realizzare il tuo filmato.',
    stageStep1Title: '01. Prodotto',
    stageStep1Desc: 'Carica o genera il riferimento del prodotto.',
    stageStep2Title: '02. Atmosfera',
    stageStep2Desc: 'Scegli un fondale o descrivi una scena.',
    stageStep3Title: '03. Regia',
    stageStep3Desc: 'Genera e rifinisci ogni versione video.',
    statusGeneratingAtmosphere: 'Creazione atmosfera',
    statusGeneratingPrompt: 'Scrittura regia',
    statusGeneratingVideo: 'Rendering video',
    statusVideoReady: 'Video pronto',
    statusIdle: 'Pronto',
    previousVersions: 'Versioni',
    editBtn: 'Modifica',
    downloadBtnAria: 'Scarica versione',
    downloadBtnTitle: 'Scarica video',
    editPlaceholder: 'Descrivi le modifiche (es. «luce più fredda», «orbita lenta»)...',
    submitEditBtn: 'Invia modifica',
    cancelBtn: 'Annulla',
    referenceInputsLabel: 'Immagini di riferimento',
    promptToggleLabel: 'Direttiva cinematografica',
    footerRights: 'Utilizzando questa funzione, confermi di avere i diritti necessari sui contenuti caricati. Non generare contenuti che violino proprietà intellettuale o privacy. L’uso è soggetto alla nostra',
    footerPolicyLink: 'Normativa sull’uso vietato',
    footerTrainingPrefix: 'I contenuti caricati possono essere utilizzati per migliorare prodotti e servizi Google in conformità con i',
    footerTermsLink: 'termini',
    logPolling: 'Verifica dello stato di rendering Omni…',
    logTimedOut: 'Tempo scaduto in attesa del rendering.',
    logStatusFailed: 'Verifica stato fallita',
    logRenderComplete: 'Rendering completato. Stream pronto.',
    logRenderFailed: 'Il motore Omni ha segnalato un errore.',
    logAnalyzing: 'Analisi delle immagini di riferimento…',
    logGeneratingAtmo: 'Generazione atmosfera:',
    logWritingImagePrompt: 'Scrittura prompt visivo (Flash Lite)…',
    logRenderingAtmo: 'Rendering scenario (Nano Banana 2 Lite)…',
    logAtmoReady: 'Atmosfera pronta.',
    logWritingVideoPrompt: 'Traduzione in direttiva cinematografica…',
    logPromptComplete: 'Direttiva pronta.',
    logInitVideo: 'Avvio pipeline video Omni…',
    logTransmittingVideo: 'Invio dati a Omni…',
    logInteractionCreated: 'Sessione di rendering creata.',
    logEditCreated: 'Modifica inviata a Omni.',
    products: {
      mug: {
        label: 'Tazza Artigianale',
        prompt: 'Elegante tazza in ceramica artigianale con smalto sfumato e ampio manico rotondo, fotografia di prodotto in studio',
        description: 'Tazza in ceramica artigianale con smalto sfumato e ampio manico rotondo.',
      },
      colorful_mug: {
        label: 'Tazza Colorata',
        prompt: 'Vivace tazza da caffè in ceramica dipinta a mano su superficie pulita, fotografia di prodotto in studio',
        description: 'Tazza da caffè in ceramica dipinta a mano dai colori vivaci.',
      },
      perfume: {
        label: 'Flacone Profumo',
        prompt: 'Flacone di profumo di lusso in vetro decorato con minerali di sodalite e malachite, fotografia di prodotto in studio',
        description: 'Elegante flacone «Nerelle» con inserti minerali di sodalite e malachite.',
      },
      sneaker: {
        label: 'Sneaker Running',
        prompt: 'Sneaker da corsa di lusso con suola modulare scultorea e inserti in suede e mesh, fotografia di prodotto in studio',
        description: 'Sneaker di lusso con suola modulare scultorea in suede e mesh.',
      },
    },
    atmospheres: {
      marble_plinth: {
        label: 'Plinto in Marmo',
        prompt: 'Plinto in marmo di Carrara su sfondo verde salvia tenue con luce solare calda direzionale e ombre morbide',
        description: 'Plinto in marmo di Carrara su sfondo salvia con luce solare netta.',
      },
      travertine_blocks: {
        label: 'Blocchi Travertino',
        prompt: 'Blocchi di travertino poroso a formare un podio geometrico sotto cielo azzurro brillante con ombre di foglie',
        description: 'Podio geometrico in travertino sotto cielo azzurro con ombre di foglie.',
      },
      plaster_palm: {
        label: 'Intonaco & Palma',
        prompt: 'Angolo in intonaco lucido baciato dal sole con pavimento rosato e sagome nette di foglie di palma',
        description: 'Angolo in intonaco lucido al tramonto con ombre di palma.',
      },
      concrete_wall: {
        label: 'Muro in Cemento',
        prompt: 'Scena minimalista con parete in cemento grezzo, texture industriali e illuminazione laterale drammatica',
        description: 'Parete minimalista in cemento grezzo con luce laterale drammatica.',
      },
    },
  },
  pt: {
    htmlLang: 'pt',
    brandTitle: 'Omni Product Studio',
    navProduct: 'Produto',
    navAtmosphere: 'Atmosfera',
    navStage: 'Palco',
    euLanguageLabel: 'Idioma UE',
    euBadge: 'Europa',
    heroTitle: 'Estúdio de Vídeo Produto',
    heroSubtitle: 'Transforme fotos estáticas em sequências cinematográficas.',
    resetSession: 'Reiniciar',
    productSectionTitle: 'Imagem do Produto',
    atmosphereSectionTitle: 'Atmosfera e Cenário',
    stepPrefixProduct: '01',
    stepPrefixAtmosphere: '02',
    tabReferenceImage: 'Imagem',
    tabDirectScene: 'Cena direta',
    directSceneLabel: 'Descreva a cena desejada',
    directScenePlaceholder: 'Ex: «bloco de obsidiana preta sob foco azul cobalto, sombras nítidas»…',
    directSceneHint: 'A atmosfera será gerada automaticamente ao iniciar o vídeo.',
    directSceneReady: 'Cena pronta para renderização',
    placeholderProduct: 'Descreva o produto desejado (ex: «frasco de vidro escuro minimalista»)…',
    placeholderAtmosphere: 'Descreva o ambiente desejado (ex: «pedra escura com luz lateral»)…',
    suggestionsLabel: 'Sugestões',
    generateProductBtn: 'Gerar produto',
    generateAtmosphereBtn: 'Gerar atmosfera',
    generatingBtn: 'A gerar…',
    orUploadOwn: 'ou carregue a sua imagem',
    dropzoneText: 'Largue uma foto ou clique para procurar',
    resetAndNew: 'Trocar imagem',
    removeImageAria: 'Remover imagem',
    promptRequiredError: 'Escreva ou selecione uma descrição primeiro.',
    generateImageError: 'Falha ao gerar imagem. Tente novamente.',
    uploadProcessError: 'Falha ao processar o ficheiro carregado.',
    uploadedReferenceDesc: 'Foto de referência carregada',
    submitReelBtn: 'Gerar Vídeo',
    generatingVideoBtn: 'A gerar…',
    hintGenerating: 'A gerar o vídeo — aguarde',
    hintMissingBoth: 'Adicione um produto e uma atmosfera para começar',
    hintMissingProduct: 'Adicione uma imagem de produto para começar',
    hintMissingAtmosphere: 'Adicione uma atmosfera ou cena para começar',
    stageTitle: 'Monitor de Produção',
    stageIdleTitle: 'A aguardar renderização',
    stageIdleSubtitle: 'Configure o produto e o cenário à esquerda para produzir o seu vídeo.',
    stageStep1Title: '01. Produto',
    stageStep1Desc: 'Carregue ou gere a referência principal.',
    stageStep2Title: '02. Atmosfera',
    stageStep2Desc: 'Escolha um fundo ou descreva uma cena.',
    stageStep3Title: '03. Realização',
    stageStep3Desc: 'Renderize e refine cada versão.',
    statusGeneratingAtmosphere: 'A criar atmosfera',
    statusGeneratingPrompt: 'A escrever guião',
    statusGeneratingVideo: 'A renderizar vídeo',
    statusVideoReady: 'Vídeo pronto',
    statusIdle: 'Em espera',
    previousVersions: 'Versões',
    editBtn: 'Editar',
    downloadBtnAria: 'Descarregar versão',
    downloadBtnTitle: 'Descarregar vídeo',
    editPlaceholder: 'Descreva as alterações (ex: «luz mais fria», «órbita lenta»)...',
    submitEditBtn: 'Aplicar edição',
    cancelBtn: 'Cancelar',
    referenceInputsLabel: 'Fontes de referência',
    promptToggleLabel: 'Diretiva cinematográfica',
    footerRights: 'Ao utilizar esta funcionalidade, confirma que possui os direitos necessários sobre o conteúdo enviado. Não gere conteúdo que viole propriedade intelectual ou privacidade. A utilização está sujeita à nossa',
    footerPolicyLink: 'Política de Utilização Proibida',
    footerTrainingPrefix: 'Note que os ficheiros enviados podem ser utilizados para melhorar produtos e serviços Google de acordo com os',
    footerTermsLink: 'termos',
    logPolling: 'A acompanhar estado do render Omni…',
    logTimedOut: 'Tempo limite excedido ao aguardar o vídeo.',
    logStatusFailed: 'Falha na verificação do estado',
    logRenderComplete: 'Renderização concluída. Vídeo pronto.',
    logRenderFailed: 'O motor Omni reportou uma falha.',
    logAnalyzing: 'A analisar imagens de referência…',
    logGeneratingAtmo: 'A gerar atmosfera:',
    logWritingImagePrompt: 'A redigir prompt visual (Flash Lite)…',
    logRenderingAtmo: 'A renderizar cenário (Nano Banana 2 Lite)…',
    logAtmoReady: 'Atmosfera pronta.',
    logWritingVideoPrompt: 'A traduzir para diretiva cinematográfica…',
    logPromptComplete: 'Diretiva concluída.',
    logInitVideo: 'A iniciar pipeline de vídeo Omni…',
    logTransmittingVideo: 'A transmitir dados para Omni…',
    logInteractionCreated: 'Sessão de render criada.',
    logEditCreated: 'Edição enviada para Omni.',
    products: {
      mug: {
        label: 'Caneca Artesanal',
        prompt: 'Caneca artesanal em cerâmica com esmalte degradê e asa redonda perfeita, fotografia de produto em estúdio',
        description: 'Caneca em cerâmica artesanal com esmalte degradê e asa redonda.',
      },
      colorful_mug: {
        label: 'Caneca Colorida',
        prompt: 'Caneca de café em cerâmica pintada à mão com cores vibrantes sobre superfície limpa, fotografia de estúdio',
        description: 'Caneca de café em cerâmica pintada à mão.',
      },
      perfume: {
        label: 'Frasco de Perfume',
        prompt: 'Frasco de perfume de luxo em vidro ornamentado com minerais de sodalita e malaquita, fotografia de estúdio',
        description: 'Frasco de perfume «Nerelle» com minerais de sodalita e malaquita.',
      },
      sneaker: {
        label: 'Ténis Running',
        prompt: 'Ténis de corrida de luxo com sola modular escultural e painéis em camurça e malha, fotografia de estúdio',
        description: 'Ténis de luxo com sola escultural em camurça e malha.',
      },
    },
    atmospheres: {
      marble_plinth: {
        label: 'Plinto em Mármore',
        prompt: 'Plinto em mármore de Carrara sobre fundo verde sálvia suave com luz solar direcional e sombras macias',
        description: 'Plinto em mármore de Carrara sobre fundo sálvia com luz solar nítida.',
      },
      travertine_blocks: {
        label: 'Blocos Travertino',
        prompt: 'Blocos porosos de travertino criando um pódio geométrico sob céu azul brilhante com sombras suaves de folhas',
        description: 'Pódio geométrico de travertino sob céu azul com sombras de folhas.',
      },
      plaster_palm: {
        label: 'Estuque & Palma',
        prompt: 'Canto em estuque polido banhado pelo sol com chão rosado suave e silhuetas nítidas de palmeira',
        description: 'Canto em estuque polido banhado pelo sol com silhuetas de palmeira.',
      },
      concrete_wall: {
        label: 'Parede de Betão',
        prompt: 'Cena minimalista com parede de betão bruto, texturas industriais subtis e iluminação lateral dramática',
        description: 'Parede minimalista em betão bruto com iluminação lateral dramática.',
      },
    },
  },
  nl: {
    htmlLang: 'nl',
    brandTitle: 'Omni Product Studio',
    navProduct: 'Product',
    navAtmosphere: 'Sfeer',
    navStage: 'Podium',
    euLanguageLabel: 'EU-taal',
    euBadge: 'Europa',
    heroTitle: 'Productvideo Studio',
    heroSubtitle: 'Zet statische productfoto’s om in filmische bewegingsshots.',
    resetSession: 'Opnieuw',
    productSectionTitle: 'Productbeeld',
    atmosphereSectionTitle: 'Sfeer & Decor',
    stepPrefixProduct: '01',
    stepPrefixAtmosphere: '02',
    tabReferenceImage: 'Beeld',
    tabDirectScene: 'Directe scène',
    directSceneLabel: 'Beschrijf de gewenste scène',
    directScenePlaceholder: 'Bijv. "zwarte obsidiaan sokkel onder kobaltblauw licht, scherpe schaduwen"…',
    directSceneHint: 'De sfeer wordt automatisch gegenereerd bij het starten van de video.',
    directSceneReady: 'Scène klaar voor rendering',
    placeholderProduct: 'Beschrijf het product (bijv. "minimalistische donkere glazen flacon")…',
    placeholderAtmosphere: 'Beschrijf de sfeer (bijv. "donkere natuursteen met strak zijlicht")…',
    suggestionsLabel: 'Suggesties',
    generateProductBtn: 'Productbeeld genereren',
    generateAtmosphereBtn: 'Sfeerbeeld genereren',
    generatingBtn: 'Bezig…',
    orUploadOwn: 'of upload je eigen foto',
    dropzoneText: 'Sleep een foto of klik om te bladeren',
    resetAndNew: 'Andere foto kiezen',
    removeImageAria: 'Afbeelding verwijderen',
    promptRequiredError: 'Voer eerst een beschrijving in of kies een suggestie.',
    generateImageError: 'Afbeelding genereren mislukt. Probeer het opnieuw.',
    uploadProcessError: 'Geüpload bestand kon niet worden verwerkt.',
    uploadedReferenceDesc: 'Geüploade referentiefoto',
    submitReelBtn: 'Video genereren',
    generatingVideoBtn: 'Bezig…',
    hintGenerating: 'Video wordt gegenereerd — een moment geduld',
    hintMissingBoth: 'Voeg een product en een sfeer toe om te starten',
    hintMissingProduct: 'Voeg een productfoto toe om te starten',
    hintMissingAtmosphere: 'Voeg een sfeer of scène toe om te starten',
    stageTitle: 'Productiemonitor',
    stageIdleTitle: 'Wachten op render',
    stageIdleSubtitle: 'Stel links je product en belichting in om een hoogwaardige productvideo te maken.',
    stageStep1Title: '01. Product',
    stageStep1Desc: 'Upload of genereer het productbeeld.',
    stageStep2Title: '02. Sfeer',
    stageStep2Desc: 'Kies een decor of beschrijf een scène.',
    stageStep3Title: '03. Regie',
    stageStep3Desc: 'Render de video en verfijn versies.',
    statusGeneratingAtmosphere: 'Sfeer genereren',
    statusGeneratingPrompt: 'Script schrijven',
    statusGeneratingVideo: 'Video renderen',
    statusVideoReady: 'Video gereed',
    statusIdle: 'Gereed',
    previousVersions: 'Versies',
    editBtn: 'Bewerken',
    downloadBtnAria: 'Versie downloaden',
    downloadBtnTitle: 'Video downloaden',
    editPlaceholder: 'Beschrijf je wijzigingen (bijv. "koeler licht", "langzame baan")…',
    submitEditBtn: 'Bewerking toepassen',
    cancelBtn: 'Annuleren',
    referenceInputsLabel: 'Referentiebronnen',
    promptToggleLabel: 'Filmische richtlijn',
    footerRights: 'Door deze functie te gebruiken bevestig je dat je over de vereiste rechten beschikt voor geüploade inhoud. Genereer geen inhoud die intellectuele eigendom of privacy schendt. Gebruik is onderworpen aan ons',
    footerPolicyLink: 'Beleid voor verboden gebruik',
    footerTrainingPrefix: 'Uploads kunnen worden gebruikt om Google-producten en -diensten te verbeteren conform onze',
    footerTermsLink: 'voorwaarden',
    logPolling: 'Renderstatus opvragen bij Omni…',
    logTimedOut: 'Time-out tijdens wachten op render.',
    logStatusFailed: 'Statuscontrole mislukt',
    logRenderComplete: 'Render voltooid. Stream gereed.',
    logRenderFailed: 'Omni meldde een foutstatus.',
    logAnalyzing: 'Referentiebeelden analyseren…',
    logGeneratingAtmo: 'Sfeer genereren:',
    logWritingImagePrompt: 'Beeldprompt schrijven (Flash Lite)…',
    logRenderingAtmo: 'Decor renderen (Nano Banana 2 Lite)…',
    logAtmoReady: 'Sfeerbeeld gereed.',
    logWritingVideoPrompt: 'Vertalen naar filmische richtlijn…',
    logPromptComplete: 'Richtlijn gereed.',
    logInitVideo: 'Omni-videopijplijn starten…',
    logTransmittingVideo: 'Gegevens verzenden naar Omni…',
    logInteractionCreated: 'Rendersessie aangemaakt.',
    logEditCreated: 'Bewerking verzonden naar Omni.',
    products: {
      mug: {
        label: 'Ambachtelijke Mok',
        prompt: 'Elegante ambachtelijke keramieken mok met verloopglazuur en groot rond handvat, studioproductfotografie',
        description: 'Ambachtelijke keramieken mok met verloopglazuur en rond handvat.',
      },
      colorful_mug: {
        label: 'Kleurrijke Mok',
        prompt: 'Kleurrijke handbeschilderde keramieken koffiemok op een strakke ondergrond, studioproductfotografie',
        description: 'Handbeschilderde kleurrijke koffiemok van keramiek.',
      },
      perfume: {
        label: 'Parfumfles',
        prompt: 'Luxe glazen parfumflacon versierd met sodaliet- en malachietmineralen, studioproductfotografie',
        description: 'Luxe parfumfles «Nerelle» met sodaliet- en malachietmineralen.',
      },
      sneaker: {
        label: 'Hardloopschoen',
        prompt: 'Luxe hardloopsneaker met sculpturale modulaire zool en suède en mesh panelen, studioproductfotografie',
        description: 'Luxe hardloopsneaker met sculpturale zool, suède en mesh.',
      },
    },
    atmospheres: {
      marble_plinth: {
        label: 'Marmeren Sokkel',
        prompt: 'Strakke Carrara marmeren sokkel voor een zachte saliegroene achtergrond met warm gericht zonlicht',
        description: 'Carrara marmeren sokkel tegen een saliegroene achtergrond met helder zonlicht.',
      },
      travertine_blocks: {
        label: 'Travertijn Blokken',
        prompt: 'Warme poreuze travertijnblokken als geometrisch podium onder een helderblauwe lucht met zachte bladschaduwen',
        description: 'Geometrisch travertijnpodium onder een azuurblauwe lucht met bladschaduwen.',
      },
      plaster_palm: {
        label: 'Pleister & Palm',
        prompt: 'Zonovergoten gepolijste pleisterhoek met zachtroze vloer en scherpe schaduwen van palmbladeren',
        description: 'Zonovergoten gepolijste pleisterhoek met palmsilhouetten.',
      },
      concrete_wall: {
        label: 'Betonnen Muur',
        prompt: 'Minimalistische scène met ruwe betonnen muur, subtiele industriële textuur en dramatische zijbelichting',
        description: 'Minimalistische ruwe betonnen muur met dramatische zijbelichting.',
      },
    },
  },
  pl: {
    htmlLang: 'pl',
    brandTitle: 'Omni Product Studio',
    navProduct: 'Produkt',
    navAtmosphere: 'Atmosfera',
    navStage: 'Scena',
    euLanguageLabel: 'Język UE',
    euBadge: 'Europa',
    heroTitle: 'Studio Wideo Produktowego',
    heroSubtitle: 'Zmień statyczne zdjęcia produktów w kinowe ujęcia.',
    resetSession: 'Resetuj',
    productSectionTitle: 'Zdjęcie Produktu',
    atmosphereSectionTitle: 'Atmosfera i Sceneria',
    stepPrefixProduct: '01',
    stepPrefixAtmosphere: '02',
    tabReferenceImage: 'Obraz',
    tabDirectScene: 'Własna scena',
    directSceneLabel: 'Opisz docelową scenerię',
    directScenePlaceholder: 'Np. „czarny obsydianowy postument w kobaltowym świetle, ostre cienie”…',
    directSceneHint: 'Atmosfera zostanie wygenerowana automatycznie po uruchomieniu wideo.',
    directSceneReady: 'Scena gotowa do renderowania',
    placeholderProduct: 'Opisz produkt (np. „minimalistyczny flakon z ciemnego szkła”)…',
    placeholderAtmosphere: 'Opisz atmosferę (np. „ciemny kamień z bocznym oświetleniem”)…',
    suggestionsLabel: 'Sugestie',
    generateProductBtn: 'Generuj obraz produktu',
    generateAtmosphereBtn: 'Generuj atmosferę',
    generatingBtn: 'Generowanie…',
    orUploadOwn: 'lub prześlij własne zdjęcie',
    dropzoneText: 'Upuść zdjęcie lub kliknij, aby wybrać',
    resetAndNew: 'Zmień obraz',
    removeImageAria: 'Usuń obraz',
    promptRequiredError: 'Najpierw wpisz lub wybierz opis.',
    generateImageError: 'Nie udało się wygenerować obrazu. Spróbuj ponownie.',
    uploadProcessError: 'Nie udało się przetworzyć pliku.',
    uploadedReferenceDesc: 'Przesłane zdjęcie referencyjne',
    submitReelBtn: 'Generuj Wideo',
    generatingVideoBtn: 'Generowanie…',
    hintGenerating: 'Trwa generowanie wideo — proszę czekać',
    hintMissingBoth: 'Dodaj produkt i atmosferę, aby rozpocząć',
    hintMissingProduct: 'Dodaj zdjęcie produktu, aby rozpocząć',
    hintMissingAtmosphere: 'Dodaj atmosferę lub opis sceny, aby rozpocząć',
    stageTitle: 'Monitor Produkcji',
    stageIdleTitle: 'Oczekiwanie na render',
    stageIdleSubtitle: 'Skonfiguruj produkt i tło po lewej stronie, aby wygenerować filmowy pokaz.',
    stageStep1Title: '01. Produkt',
    stageStep1Desc: 'Prześlij lub wygeneruj obraz główny.',
    stageStep2Title: '02. Atmosfera',
    stageStep2Desc: 'Wybierz tło lub opisz oświetlenie.',
    stageStep3Title: '03. Reżyseria',
    stageStep3Desc: 'Renderuj i dopracowuj kolejne wersje.',
    statusGeneratingAtmosphere: 'Tworzenie atmosfery',
    statusGeneratingPrompt: 'Pisanie scenariusza',
    statusGeneratingVideo: 'Renderowanie wideo',
    statusVideoReady: 'Wideo gotowe',
    statusIdle: 'Gotowy',
    previousVersions: 'Wersje',
    editBtn: 'Edytuj',
    downloadBtnAria: 'Pobierz wersję',
    downloadBtnTitle: 'Pobierz wideo',
    editPlaceholder: 'Opisz zmiany (np. „chłodniejsze światło”, „powolna orbita”)…',
    submitEditBtn: 'Zastosuj edycję',
    cancelBtn: 'Anuluj',
    referenceInputsLabel: 'Obrazy referencyjne',
    promptToggleLabel: 'Dyrektywa filmowa',
    footerRights: 'Korzystając z tej funkcji, potwierdzasz posiadanie praw do przesyłanych treści. Nie generuj treści naruszających prawa autorskie ani prywatność. Korzystanie podlega naszej',
    footerPolicyLink: 'Polityce niedozwolonego użytku',
    footerTrainingPrefix: 'Przesłane materiały mogą być wykorzystywane do ulepszania produktów i usług Google zgodnie z',
    footerTermsLink: 'warunkami',
    logPolling: 'Sprawdzanie statusu renderowania Omni…',
    logTimedOut: 'Przekroczono limit czasu oczekiwania na render.',
    logStatusFailed: 'Błąd sprawdzania statusu',
    logRenderComplete: 'Renderowanie zakończone. Strumień gotowy.',
    logRenderFailed: 'Silnik Omni zgłosił błąd.',
    logAnalyzing: 'Analizowanie obrazów referencyjnych…',
    logGeneratingAtmo: 'Generowanie atmosfery:',
    logWritingImagePrompt: 'Tworzenie opisu obrazu (Flash Lite)…',
    logRenderingAtmo: 'Renderowanie scenerii (Nano Banana 2 Lite)…',
    logAtmoReady: 'Obraz atmosfery gotowy.',
    logWritingVideoPrompt: 'Tłumaczenie na dyrektywę filmową…',
    logPromptComplete: 'Dyrektywa gotowa.',
    logInitVideo: 'Uruchamianie potoku wideo Omni…',
    logTransmittingVideo: 'Przesyłanie danych do Omni…',
    logInteractionCreated: 'Utworzono sesję renderowania.',
    logEditCreated: 'Wysłano edycję do Omni.',
    products: {
      mug: {
        label: 'Kubek Rzemieślniczy',
        prompt: 'Elegancki rzemieślniczy kubek ceramiczny z gradientowym szkliwem i dużym okrągłym uchem, studyjna fotografia produktu',
        description: 'Rzemieślniczy kubek ceramiczny z gradientowym szkliwem i dużym uchem.',
      },
      colorful_mug: {
        label: 'Kolorowy Kubek',
        prompt: 'Ręcznie malowany kolorowy kubek ceramiczny do kawy na czystym tle, studyjna fotografia produktu',
        description: 'Ręcznie malowany kolorowy kubek ceramiczny do kawy.',
      },
      perfume: {
        label: 'Flakon Perfum',
        prompt: 'Luksusowy szklany flakon perfum zdobiony minerałami sodalitu i malachitu, studyjna fotografia produktu',
        description: 'Luksusowy szklany flakon «Nerelle» z minerałami sodalitu i malachitu.',
      },
      sneaker: {
        label: 'Buty Biegowe',
        prompt: 'Luksusowy but do biegania ze rzeźbioną modułową podeszwą z zamszu i siatki, studyjna fotografia produktu',
        description: 'Luksusowe buty do biegania ze rzeźbioną podeszwą z zamszu i siatki.',
      },
    },
    atmospheres: {
      marble_plinth: {
        label: 'Marmurowy Postument',
        prompt: 'Nieskazitelny postument z marmuru karraryjskiego na szałwiowym tle w ciepłym świetle słonecznym',
        description: 'Postument z marmuru karraryjskiego na szałwiowym tle w świetle słonecznym.',
      },
      travertine_blocks: {
        label: 'Bloki Trawertynu',
        prompt: 'Porowate bloki trawertynu tworzące geometryczne podium pod błękitnym niebem z miękkimi cieniami liści',
        description: 'Geometryczne podium z trawertynu pod błękitnym niebem z cieniami liści.',
      },
      plaster_palm: {
        label: 'Tynk i Palma',
        prompt: 'Skąpany w słońcu polerowany tynk z delikatnie różową podłogą i wyraźnymi cieniami liści palmy',
        description: 'Skąpany w słońcu polerowany tynk z cieniami liści palmy.',
      },
      concrete_wall: {
        label: 'Betonowa Ściana',
        prompt: 'Minimalistyczna sceneria z surową betonową ścianą, subtelną teksturą i dramatycznym światłem bocznym',
        description: 'Minimalistyczna surowa ściana z betonu z dramatycznym oświetleniem bocznym.',
      },
    },
  },
};

export const LANGUAGE_STORAGE_KEY = 'omni_studio_eu_lang';

export function isSupportedLanguage(code: string | null | undefined): code is EuLangCode {
  if (!code) return false;
  return EU_LANGUAGES.some((lang) => lang.code === code);
}

export function normalizeLanguageTag(tag: string | null | undefined): EuLangCode | null {
  if (!tag) return null;
  const base = tag.trim().toLowerCase().split(/[-_]/)[0];
  return isSupportedLanguage(base) ? base : null;
}

export function detectInitialLanguage(options?: {
  search?: string;
  stored?: string | null;
  browserLanguages?: readonly string[];
}): EuLangCode {
  if (options?.search) {
    try {
      const params = new URLSearchParams(options.search);
      const fromQuery = normalizeLanguageTag(params.get('lang'));
      if (fromQuery) return fromQuery;
    } catch {
      // ignore invalid query string
    }
  }
  const fromStore = normalizeLanguageTag(options?.stored);
  if (fromStore) return fromStore;

  if (options?.browserLanguages) {
    for (const lang of options.browserLanguages) {
      const normalized = normalizeLanguageTag(lang);
      if (normalized) return normalized;
    }
  }
  return 'fr';
}

export function getTranslations(lang: EuLangCode): StudioTranslations {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.fr;
}

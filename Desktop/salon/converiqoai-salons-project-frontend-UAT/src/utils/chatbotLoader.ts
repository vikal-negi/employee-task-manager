'use client';

const CHATBOT_BUNDLE_PATH = '/chatbot.bundle.js';
const CHATBOT_SCRIPT_SELECTOR = 'script[data-chatbot-bundle="true"]';

type ChatbotApiEndpointConfig = {
  baseUrl?: string;
  chatMessage?: string;
  chatMessageCandidates?: string[];
  queryEndpoint?: string;
  queryEndpointCandidates?: string[];
  [key: string]: unknown;
};

export type ChatbotRuntimeConfig = {
  apiEndpoint?: ChatbotApiEndpointConfig;
  geminiApiKey?: string;
  geminiModel?: string;
  enableVoice?: boolean;
  [key: string]: unknown;
};

type CleanupOptions = {
  removeScript?: boolean;
  removeGlobals?: boolean;
};



let pendingScriptLoad: Promise<HTMLScriptElement> | null = null;

function mergeChatbotConfig(
  baseConfig: ChatbotRuntimeConfig = {},
  overrideConfig: ChatbotRuntimeConfig = {},
): ChatbotRuntimeConfig {
  return {
    ...baseConfig,
    ...overrideConfig,
    apiEndpoint: {
      ...(baseConfig.apiEndpoint || {}),
      ...(overrideConfig.apiEndpoint || {}),
    },
  };
}

function normalizeLocalApiBaseUrl(baseUrl?: string): string | undefined {
  if (!baseUrl) {
    return baseUrl;
  }

  try {
    const url = new URL(baseUrl, typeof window !== 'undefined' ? window.location.origin : 'http://localhost');
    if (
      url.protocol === 'http:' &&
      url.hostname === 'localhost' &&
      typeof window !== 'undefined' &&
      /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)
    ) {
      url.hostname = '127.0.0.1';
      return url.toString().replace(/\/$/, '');
    }
  } catch {
    return baseUrl;
  }

  return baseUrl;
}

function getChatbotScript(): HTMLScriptElement | null {
  return (
    document.querySelector<HTMLScriptElement>(CHATBOT_SCRIPT_SELECTOR) ||
    document.querySelector<HTMLScriptElement>('script[src*="/chatbot.bundle.js"]')
  );
}

function waitForScriptLoad(script: HTMLScriptElement): Promise<HTMLScriptElement> {
  if (script.dataset.loaded === 'true' || window.mobiloliteWidgetNew) {
    script.dataset.loaded = 'true';
    return Promise.resolve(script);
  }

  if (pendingScriptLoad) {
    return pendingScriptLoad;
  }

  pendingScriptLoad = new Promise<HTMLScriptElement>((resolve, reject) => {
    const handleLoad = () => {
      script.dataset.loaded = 'true';
      pendingScriptLoad = null;
      resolve(script);
    };

    const handleError = () => {
      pendingScriptLoad = null;
      reject(new Error('Failed to load chatbot bundle'));
    };

    script.addEventListener('load', handleLoad, { once: true });
    script.addEventListener('error', handleError, { once: true });
  });

  return pendingScriptLoad;
}

export function applyChatbotRuntimeConfig(
  config: ChatbotRuntimeConfig = {},
): ChatbotRuntimeConfig {
  if (typeof window === 'undefined') {
    return config;
  }

  const envConfig: ChatbotRuntimeConfig = {
    apiEndpoint: {
      baseUrl: process.env.NEXT_PUBLIC_API_URL || '',
      chatMessage: '/api/v1/chatbot/message',
      queryEndpoint: '/api/v1/chatbot/message',
      chatMessageCandidates: [
        '/api/v1/chatbot/message',
        '/api/chatbot/message',
        '/api/v1/conversation',
        '/conversation',
      ],
    },
    geminiApiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || undefined,
    geminiModel: process.env.NEXT_PUBLIC_GEMINI_MODEL || undefined,
    enableVoice: true,
  };

  const mergedConfig = mergeChatbotConfig(
    mergeChatbotConfig(envConfig, window.GlamourSalonConfigNew),
    config,
  );

  if (mergedConfig.apiEndpoint?.baseUrl) {
    mergedConfig.apiEndpoint.baseUrl = normalizeLocalApiBaseUrl(mergedConfig.apiEndpoint.baseUrl);
  }

  window.GlamourSalonConfigNew = mergedConfig;

  if (window.mobiloliteWidgetNew?.config) {
    window.mobiloliteWidgetNew.config = mergeChatbotConfig(
      window.mobiloliteWidgetNew.config,
      mergedConfig,
    );
    if (mergedConfig.apiEndpoint?.chatMessage) {
      window.mobiloliteWidgetNew.resolvedChatMessagePath =
        typeof window.mobiloliteWidgetNew.normalizeApiPath === 'function'
          ? window.mobiloliteWidgetNew.normalizeApiPath(mergedConfig.apiEndpoint.chatMessage)
          : mergedConfig.apiEndpoint.chatMessage;
    }
  }

  return mergedConfig;
}

export function ensureChatbotBundleLoaded(): Promise<HTMLScriptElement> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Chatbot bundle can only load in the browser'));
  }

  const existingScript = getChatbotScript();
  if (existingScript) {
    existingScript.dataset.chatbotBundle = 'true';
    return waitForScriptLoad(existingScript);
  }

  const script = document.createElement('script');
  script.src = CHATBOT_BUNDLE_PATH;
  script.async = true;
  script.dataset.chatbotBundle = 'true';
  document.body.appendChild(script);

  return waitForScriptLoad(script);
}

export function cleanupChatbotArtifacts({
  removeScript = false,
  removeGlobals = false,
}: CleanupOptions = {}): void {
  if (typeof window === 'undefined') {
    return;
  }

  const selectors = [
    '.mobilolite-new-widget',
    '[class*="mobilolite"]',
    'div[id^="glamour-salon-widget"]',
  ];

  const removedNodes = new Set<Element>();
  selectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element) => {
      if (!removedNodes.has(element)) {
        removedNodes.add(element);
        element.remove();
      }
    });
  });

  if (removeScript) {
    document
      .querySelectorAll<HTMLScriptElement>('script[src*="/chatbot.bundle.js"]')
      .forEach((script) => script.remove());
    pendingScriptLoad = null;
  }

  if (removeGlobals) {
    delete window.mobiloliteWidgetNew;
    delete window.GlamourSalonWidgetNew;
  }
}

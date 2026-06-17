interface MobiloliteWidgetConfig {
  apiEndpoint: {
    baseUrl: string;
    chatMessage: string;
    queryEndpoint?: string;
    chatMessageCandidates?: string[];
    queryEndpointCandidates?: string[];
  };
}

interface MobiloliteWidgetInstance {
  toggleMinimize: () => void;
  toggleFullscreen: () => void;
  close: () => void;
  addBotMessage: (message: string, options?: unknown[], questionType?: string) => Promise<void>;
  addUserMessage: (message: string) => void;
  sendMessage: () => Promise<void>;
  generateSessionId: () => string;
  parseMarkdown: (text: string) => string;
  handleHeaderClick: (event: Event) => void;
  handleClose: () => void;
  resetSession: () => void;
  render: () => void;
  renderMessages: () => void;
  startConversation: () => Promise<boolean>;
  shouldTriggerLeadGeneration: (message: string) => boolean;
  startLeadGeneration: () => Promise<void>;
  config?: any;
  container?: Element | null;
  [key: string]: unknown;
}

declare global {
    // eslint-disable-next-line no-var
    var passwordResetTokens: Map<string, {
      email: string;
      expiresAt: Date;
    }> | undefined;

    interface Window {
      GlamourSalonConfigNew?: any;
      GlamourSalonWidgetNew?: any;
      MobiloliteConfigNew?: MobiloliteWidgetConfig;
      mobiloliteWidgetNew?: MobiloliteWidgetInstance;
    }
  }
  
  export {};

declare module 'react-apexcharts' {
  import React from 'react';
  import type { ApexOptions } from 'apexcharts';
  type Props = {
    options: ApexOptions;
    series: unknown[];
    type?: string;
    width?: string | number;
    height?: string | number;
    [key: string]: unknown;
  };
  const ReactApexChart: React.FC<Props>;
  export default ReactApexChart;
}

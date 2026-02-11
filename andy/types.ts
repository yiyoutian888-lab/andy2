
export interface SongData {
  title: string;
  lyrics: string;
  sunoPrompt: {
    style: string;
    description: string;
  };
  singingTips: string[];
  musicalAnalysis: string;
}

export enum GenerationState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

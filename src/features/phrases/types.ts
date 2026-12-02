export type Phrase = {
  id: number;
  text: string;
  scenarioId: number;
  isFavorite: boolean;
  createdAt: number;
  updatedAt: number;
};

export type PhraseInput = {
  text: string;
  scenarioId: number;
};

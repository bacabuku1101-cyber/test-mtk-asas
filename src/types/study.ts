export type PacketCategory =
  | 'keuangan'
  | 'kombinatorik'
  | 'peluang'
  | 'ppkn';

export type DifficultyLevel = 'LOTS' | 'MOTS' | 'HOTS' | 'Konsep';

export interface QuestionOption {
  label: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
}

export interface SubAnswer {
  part: string;
  steps: string[];
  finalAnswer: string;
}

export interface QuestionItem {
  id: string;
  packetId: string;
  number: string;
  category: PacketCategory;
  topic: string;
  difficulty: DifficultyLevel;
  title: string;
  prompt: string;
  diagramType?: 'graph-aklc';
  options?: QuestionOption[];
  correctOption?: 'A' | 'B' | 'C' | 'D' | 'E';
  given?: string[];
  asked?: string;
  steps: string[];
  subAnswers?: SubAnswer[];
  finalAnswer: string;
  note?: string;
}

export interface QuestionPacket {
  id: string;
  title: string;
  shortTitle: string;
  sourceFileName: string;
  category: PacketCategory;
  description: string;
  questionCount: number;
}

export interface PpknIndicatorItem {
  no: number;
  source: 'Sumber 1 (Base Soal)' | 'Sumber 2 (Analisis HOTS)';
  materiPokok: string;
  indikator: string;
  levelKognitif: string;
  kesulitan: 'Mudah' | 'Sedang' | 'Sulit';
  konsepKunci: string;
  caraMenjawab: string[];
  contohJawaban: string;
}

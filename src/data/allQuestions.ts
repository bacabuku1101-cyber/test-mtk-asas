import { KEUANGAN_QUESTIONS } from './questionsKeuangan';
import { KEUANGAN_10_QUESTIONS } from './questionsKeuangan10';
import { KOMBINATORIK_QUESTIONS } from './questionsKombinatorik';
import { PENCACAHAN_25_QUESTIONS } from './questionsPencacahan25';
import { PELUANG_QUESTIONS } from './questionsPeluang';
import { DRILL_PELUANG_QUESTIONS } from './questionsDrillPeluang';
import { PELUANG_XII_20_QUESTIONS } from './questionsPeluangXii20';
import { ASAS_GABUNGAN_QUESTIONS } from './questionsAsasGabungan';
import { PPKN_REFLEKSI_QUESTIONS } from './ppknData';
import { QuestionItem } from '../types/study';

export const ALL_QUESTIONS: QuestionItem[] = [
  ...KEUANGAN_QUESTIONS,
  ...KEUANGAN_10_QUESTIONS,
  ...KOMBINATORIK_QUESTIONS,
  ...PENCACAHAN_25_QUESTIONS,
  ...PELUANG_QUESTIONS,
  ...DRILL_PELUANG_QUESTIONS,
  ...PELUANG_XII_20_QUESTIONS,
  ...ASAS_GABUNGAN_QUESTIONS,
  ...PPKN_REFLEKSI_QUESTIONS,
];

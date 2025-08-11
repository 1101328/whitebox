import { z } from "zod";

export const jp = {
  nameKanji: z.string().min(1, "必須"),
  nameKana: z.string().regex(/^[ァ-ヶー　]+$/, "全角カナのみ"),
  // Kanji name fields: disallow numbers and symbols (allow letters/ideographs/whitespace/中点)
  familyNameKanji: z
    .string()
    .min(1, "必須")
    // 空白・数字(半角/全角)・記号(中点含む)を禁止
    .regex(/^[^\s0-9０-９・\p{S}\p{P}]+$/u, "空白・数字・記号は不可"),
  givenNameKanji: z
    .string()
    .min(1, "必須")
    .regex(/^[^\s0-9０-９・\p{S}\p{P}]+$/u, "空白・数字・記号は不可"),
  // カナは全角/半角カナを許容（スペース・数字・記号は不可）
  familyNameKana: z.string().regex(/^[ァ-ヶーｦ-ﾟ]+$/u, "カナのみ"),
  givenNameKana: z.string().regex(/^[ァ-ヶーｦ-ﾟ]+$/u, "カナのみ"),
  postalCode: z.string().regex(/^\d{3}-?\d{4}$/, "123-4567 形式"),
  phone: z.string().regex(/^(0\d{1,4}-\d{1,4}-\d{4}|\d{10,11})$/, "電話番号形式"),
  birthday: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "YYYY-MM-DD"),
  profile: z.object({
    postalCode: z.string().regex(/^\d{3}-?\d{4}$/, '入力されていません'),
    prefecture: z.string().min(1, '入力されていません'),
    city: z.string().min(1, '入力されていません'),
    address1: z.string().min(1, '入力されていません'),
    address2: z.string().optional(),
    building: z.string().optional(),
    chome: z.string().min(1, '入力されていません'),
    ban: z.string().min(1, '入力されていません'),
    go: z.string().min(1, '入力されていません'),
    gender: z.string().min(1, '入力されていません'),
    phone: z.string().regex(/^(0\d{1,4}-\d{1,4}-\d{4}|\d{10,11})$/, '入力されていません'),
    birthday: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, '入力されていません'),
  }),
};

import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    // Для упрощения получаем только текст
    // В реальном проекте можно использовать multer для обработки файлов
    res.status(200).json({ message: "Данные успешно получены" });
  } else {
    res.status(405).json({ message: "Метод не поддерживается" });
  }
}
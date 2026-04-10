import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "赵尚阳 - 生物技术专业简历",
  description: "吉林农业大学生物技术专业应届本科毕业生，GPA 3.91/5，拥有丰富的科研项目经验，擅长分子生物学与基因工程。",
  keywords: ["赵尚阳", "生物技术", "简历", "吉林农业大学", "分子生物学", "基因工程"],
  authors: [{ name: "赵尚阳" }],
  openGraph: {
    title: "赵尚阳 - 生物技术专业简历",
    description: "吉林农业大学生物技术专业应届本科毕业生",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

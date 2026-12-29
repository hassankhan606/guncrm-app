import { ImageResponse } from "next/og";
import { TbBrandNextjs, TbBrandTypescript } from "react-icons/tb";
import { BiLogoTailwindCss } from "react-icons/bi";
import { SiPrisma, SiReact, SiOpenai, SiPostgresql } from "react-icons/si";
import fs from "fs";
import path from "path";

//export const runtime = "edge";


export async function GET(request: Request) {
  try {
    const interExtrabold = fs.readFileSync(
      path.resolve("./public/Inter-Bold.ttf")
    );
    /*     const interExtrabold = fetch(
      new URL("../../../public/Inter-Bold.ttf", import.meta.url)
    ).then((res) => res.arrayBuffer()); */
    const { searchParams } = new URL(request.url);

    const hasTitle = searchParams.has("title");
    const title = hasTitle
      ? searchParams.get("title")?.slice(0, 200)
      : "Gun CRM";

    const hasDescription = searchParams.has("description");

    const description = hasDescription
      ? searchParams.get("description")?.slice(0, 200)
      : "Gun CRM is an open-source customer relationship management application built with Next.js, React, TypeScript, PostgreSQL, and Prisma.";

    return new ImageResponse(
      (
        <div tw="flex flex-row-reverse h-full bg-neutral-800 ">
          <div tw="flex w-1/2 h-full items-center justify-center">
            <div tw="flex flex-col w-[88%] rounded-2xl bg-neutral-700 p-8 border border-neutral-600">
              <div tw="flex text-white text-3xl mb-6">Illustrative dashboard</div>
              <div tw="flex flex-row flex-wrap">
                {[
                  ["Accounts", "128"],
                  ["Open deals", "36"],
                  ["Tasks", "74"],
                  ["Invoices", "19"],
                ].map(([label, value]) => (
                  <div tw="flex flex-col w-[45%] m-2 rounded-xl bg-neutral-800 p-5" key={label}>
                    <span tw="text-base text-neutral-400">{label}</span>
                    <span tw="text-4xl text-white mt-2">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div tw="flex flex-col w-1/2 p-[48px] mt-auto text-white">
            <h1 tw="text-[52px]">{title}</h1>
            <p tw="text-[26px] text-neutral-400">{description}</p>
            <span tw="py-5">
              <TbBrandNextjs size={50} color={"white"} />
              <TbBrandTypescript size={50} color={"blue"} />
              <SiPostgresql size={50} color={"#6fa8dc"} />
              <SiPrisma size={50} color={"purple"} />
              <SiReact size={50} color={"blue"} />
              <BiLogoTailwindCss size={50} color={"blue"} />
              <SiOpenai size={50} color={"white"} />
            </span>

            <p tw="text-neutral-300 pb-10">Gun CRM</p>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        fonts: [
          {
            name: "Inter",
            data: await interExtrabold,
            style: "normal",
            weight: 800,
          },
        ],
      }
    );
  } catch (error: unknown) {
    return new Response("Failed to generate OG image", { status: 500 });
  }
}

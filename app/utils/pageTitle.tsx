import Head from "next/head";

function PageTitle(title: string) {
  return (
    <Head>
      <title>{title}</title>
    </Head>
  );
}

export default PageTitle;

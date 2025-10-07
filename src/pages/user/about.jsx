import Jumbotron from "@/components/Jumbotron";
import Tables from "@/components/Tables";
import Head from "next/head";

const Dancok = () => {
  return (
    <div>
      <Head>
        <title>About Admin Page</title>
      </Head>

      <Jumbotron />
      <Tables />
    </div>
  );
};

export default Dancok;

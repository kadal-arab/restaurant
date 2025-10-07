const JmbOne = () => {
  return (
    <div>
      <section class="bg-center bg-no-repeat bg-cover bg-[url('/bg.jpg')] bg-gray-500 bg-blend-multiply h-screen bg-fixed md:-mb-24 ">
        <img
          className="w-80 m-auto flex py-24 md:w-3/4 lg:w-1/5 lg:pt-48"
          src="/logo.png"
          alt=""
        />
        <h1 className="text-neutral-50 text-3xl text-center font-serif px-10 font-bold md:text-6xl lg:text-8xl">
          One Step to Making a Good Start
        </h1>
        <p className="text-neutral-50 text-base text-center font-mono px-5 mt-10 md:text-2xl">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Est ipsam
          blanditiis sit aperiam dolores ad illum earum natus, aspernatur ullam
          maxime, repellendus neque dolorem.
        </p>
      </section>
      <section className="bg-stone-200 text-center lg:h-screen ">
        <div className="px-12 ">
          <div className="py-5 lg:mt-24">
            <p className="font-mono text-xl mb-4 md:text-3xl">OUR MENU</p>
            <h1 className="font-serif text-3xl font-extrabold md:text-5xl lg:text-6xl">
              Delicious From The Chef
            </h1>
          </div>
          <div className="grid lg:grid-cols-2 lg:px-36 lg:gap-16 lg:py-20">
            <div className="py-5">
              <h1 className="font-light text-lg mb-3 md:text-2xl lg:text-3xl">
                PEAR SALAD / $11
              </h1>
              <p className="md:text-xl lg:text-2xl">
                Reid’s Orchard Pears / Bitter Greens / Granola / Big Firefly /
                Farms Black and Blue / Pine Nut Vinaigrette
              </p>
            </div>
            <div className="py-5">
              <h1 className="font-light text-lg mb-3 md:text-2xl lg:text-3xl">
                BRODETTO DI PESCE / $9
              </h1>
              <p className="md:text-xl lg:text-2xl">
                Adriatic Seafood Soup / Clams / Prawns / Livornese / Langoustine
                Scallop / Celery / Olive
              </p>
            </div>
            <div className="py-5">
              <h1 className="font-light text-lg mb-3 md:text-2xl lg:text-3xl">
                FARM GREENS / $9
              </h1>
              <p className="md:text-xl lg:text-2xl">
                Honey Vinaigrette / House Cheese Crouton / Fine Herbs
              </p>
            </div>
            <div className="py-5">
              <h1 className="font-light text-lg mb-3 md:text-2xl lg:text-3xl">
                GRILLED KALE / $9
              </h1>
              <p className="md:text-xl lg:text-2xl">
                Bitter Greens / House Cheese Crouton / Kamon Iberico
              </p>
            </div>
            <div className="py-5">
              <h1 className="font-light text-lg mb-3 md:text-2xl lg:text-3xl">
                RICOTTA GNUD / $18
              </h1>
              <p className="md:text-xl lg:text-2xl">
                Marinated Sardine / Red Currant / Chanterelles / Pine Nuts /
                Mantecato Vitello / Fennel / Olive / Pepitas
              </p>
            </div>
            <div className="py-5">
              <h1 className="font-light text-lg mb-3 md:text-2xl lg:text-3xl">
                CANESTRELLI / $18
              </h1>
              <p className="md:text-xl lg:text-2xl">
                Reid Orchatd Pears / Bitter Greens / House Cheese Crouton /
                Marinated Sardine / Chanterelles / Clams
              </p>
            </div>
          </div>
        </div>
      </section>
      <section class="bg-center bg-no-repeat bg-cover bg-[url('/bg2.jpg')] bg-gray-200 bg-blend-multiply h-screen bg-fixed md:h-5/6">
        <div className="grid md:grid-cols-2 md:gap-2 text-center text-white px-10 py-10 m-auto  ">
          <div className="transparant py-5 mt-5 rounded-lg md:h-80 ">
            <i className="fa-solid fa-ice-cream text-6xl mb-4 md:mt-20"></i>
            <p className="font-serif">TOP-ES CREAM</p>
          </div>
          <div className="transparant py-5 mt-5 rounded-lg">
            <i className="fa-solid fa-ice-cream text-6xl mb-4 md:mt-20"></i>
            <p className="font-serif">TOP-ES CREAM</p>
          </div>
          <div className="transparant py-5 mt-5 rounded-lg md:h-80">
            <i className="fa-solid fa-ice-cream text-6xl mb-4 md:mt-20"></i>
            <p className="font-serif">TOP-ES CREAM</p>
          </div>
          <div className="transparant py-5 mt-5 rounded-lg">
            <i className="fa-solid fa-ice-cream text-6xl mb-4 md:mt-20"></i>
            <p className="font-serif">TOP-ES CREAM</p>
          </div>
        </div>
      </section>
      {/* CARD */}
      <section className="bg-stone-200 lg:px-28 lg:py-12">
        <div className="grid md:grid-cols-3 md:gap-2 px-10 py-5 md:p-10">
          <div>
            <img className="rounded-sm m-auto" src="/food1.jpg" alt="" />
          </div>
          <div className="text-center py-5 lg:mt-40 ">
            <h1 className="font-light text-xl lg:text-3xl lg:mb-7">HISTORY</h1>
            <h2 className="font-serif text-2xl py-3 font-bold lg:text-3xl lg:mb-5">
              Strange story of the emergence of healthy food
            </h2>
            <p className="mb-5 lg:text-xl lg:px-5">
              Sample text. Click to select the text box. Click again or double
              click to start editing the text.
            </p>
            <a href="">
              <p className="text-sky-950 lg:text-xl lg:mt-40">READ MORE</p>
            </a>
          </div>
          <div>
            <img src="/food2.jpg" alt="" />
          </div>
          <div className="text-center py-5 lg:mt-40">
            <h1 className="font-light text-xl lg:text-3xl lg:mb-7">COMUNITY</h1>
            <h2 className="font-serif text-2xl py-3 font-bold lg:text-3xl lg:mb-5">
              Healthy food in social networks, with us interesting
            </h2>
            <p className="mb-5 lg:text-xl lg:px-5">
              Sample text. Click to select the text box. Click again or double
              click to start editing the text.
            </p>
            <a href="">
              <p className="text-sky-950 lg:text-xl lg:mt-40">READ MORE</p>
            </a>
          </div>
          <div>
            <img src="/food3.jpg" alt="" />
          </div>
          <div className="text-center py-5 lg:mt-40">
            <h1 className="font-light text-xl lg:text-3xl lg:mb-7">
              PHILOSOPHY
            </h1>
            <h2 className="font-serif text-2xl py-3 font-bold lg:text-3xl lg:mb-5">
              Only the best food, the best musicians the best guests
            </h2>
            <p className="mb-5 lg:text-xl lg:px-5">
              Sample text. Click to select the text box. Click again or double
              click to start editing the text.
            </p>
            <a href="">
              <p className="text-sky-950 lg:text-xl lg:mt-40">READ MORE</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JmbOne;

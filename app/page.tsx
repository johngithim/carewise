export default function Home() {
  return (
    <div className={"flex flex-col items-center justify-center h-screen p-6"}>
      <div className={"flex-1 flex flex-col items-center justify-center"}>
        <div className={"mb-8"}>
          <h1 className={"text-4xl md:text-5xl font-bold text-center"}>
            Welcome to <br />
            <span className={"text-blue-700 text-5xl md:text-6xl"}>
              CareWise
            </span>
          </h1>
        </div>

        <div
          className={
            "text-center max-w-xl flex-col items-center justify-center"
          }
        >
          <p className={"mb-8"}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque
            dolore quas ratione repellendus? Amet beatae consequatur delectus
            dolorem harum inventore nisi obcaecati, pariatur provident,
          </p>
        </div>
      </div>
    </div>
  );
}

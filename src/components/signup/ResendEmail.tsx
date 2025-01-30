import useLocalStorage from "@/hooks/useLocalStorage";
// import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

const ResendEmail = () => {
  // const searchParams = useSearchParams();
  // const email = searchParams.get("user");
  const [startInterval, setStartInterval] = useState(false);
  const [count, setCount] = useState(0);
  const { getItem, setItem } = useLocalStorage();

  useEffect(() => {
    const timeInterval = setInterval(() => {
      const currentTime = localStorage.getItem("count");
      if (currentTime) {
        const parsedTime = JSON.parse(currentTime);
        if (parsedTime > 0) {
          const newTime = parsedTime - 1000;
          setCount(newTime);
          setItem("count", newTime);
        }
        setStartInterval(false);
      }
    }, 1000);
    return () => clearInterval(timeInterval);
  }, [startInterval]);

  function resend() {
    // default time in seconds
    const defaultCountdownTime = 10000;
    const numberOfTimesCalled = getItem("numberOfTimesCalled");
    // if called previously
    if (numberOfTimesCalled) {
      const result = defaultCountdownTime * Number(numberOfTimesCalled);
      // onsuccess
      const newTimesCalled = Number(numberOfTimesCalled) + 1;
      setItem("numberOfTimesCalled", newTimesCalled);
      setStartInterval(true);
      setItem("count", result);

      return;
    }
    setItem(numberOfTimesCalled, 1);
    // onSuccess

    setItem("count", defaultCountdownTime);
    setStartInterval(true);
    setItem("numberOfTimesCalled", 1);
  }
  const minutes = Math.floor(Number(count) / 60000);
  const seconds = Math.floor((Number(count) % 60000) / 1000);
  return (
    <div className="flex items-center justify-center gap-2">
      {/* <span className="text-sm text-grey-500 text-center ">
        Didn’t receive the mail?
      </span>{" "} */}
      {/* {isPending ? (
				<>
					<span className="flex items-center">
						<RotateCw className="mr-2 size-4 animate-spin text-primary" />
					</span>
				</>
			) : (
				<> */}
      {Number(count) > 0 ? (
        <span className="text-xs text-primary">
          {`${minutes.toString().padStart(2, "0")}: 
							${seconds.toString().padStart(2, "0")}`}
        </span>
      ) : (
        <Button
          onClick={resend}
          variant="link"
          className="py-0 px-0 h-auto text-primary-blue-200 text-xs lg:text-sm"
        >
          Resend
        </Button>
      )}
      {/* </>
			)} */}
    </div>
  );
};
export default ResendEmail;

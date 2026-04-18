"use client";

import { Button } from "@/components/ui/button";
import { orpc } from "@/orpc/orpc-rq.client";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

const Page = () => {
  const { data, isLoading } = useQuery(
    orpc.hello.test.queryOptions({ input: { name: "Hoang " } }),
  );

  const textAction = useMutation(
    orpc.hello.action.mutationOptions({
      onSuccess: () => {
        toast.success("Test successfully");
      },
      onError: (data) => {
        toast.error(data.message);
      },
    }),
  );

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="text-red-500">
      <pre>{JSON.stringify(data, null, 2)}</pre>
      <Button
        disabled={textAction.isPending}
        onClick={() => textAction.mutate({ name: "Hoang" })}
        variant="destructive"
      >
        Click
      </Button>
    </div>
  );
};

export default Page;

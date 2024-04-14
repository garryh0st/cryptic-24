"use client";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useEffect, useState } from "react";
const formSchema = z.object({
  answer: z
    .string()
    .min(1, { message: "Answer has to be atleast 1 character long" }),
});

type Props = {
  question: string;
};

export const AnswerField = ({ question }: Props) => {
  const [isMounted, setIsMounted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      answer: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await axios.patch("/api/answer", values);
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  const { isSubmitting } = form.formState;
  useEffect(() => {
    setIsMounted(true);
  });

  if (!isMounted) {
    return null;
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex space-y-2 h-full w-[calc(100vw/4)] justify-center items-center  flex-col "
        >
          <FormField
            control={form.control}
            name="answer"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="text-lg font-bold flex justify-center">
                  {question}
                </FormLabel>
                <FormControl className="w-full bg-red-600">
                  <Input
                    type="text"
                    disabled={isSubmitting}
                    placeholder="name"
                    {...field}
                    className="flex  bg-neutral-800 ring-1 ring-[#ffffff25] border-0 outline-0 active:outline-0  active:border-0 active:ring-0"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-center gap-x-2 w-full mt-2">
            <Button
              type="submit"
              className="border border-[#ffffff25] flex w-full"
              variant={"ghost"}
            >
              Submit
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

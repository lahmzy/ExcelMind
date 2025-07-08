import Modal from "@/components/modal/Modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { TEACHER_ADD_COMMENT_TO_CURRICULUM } from "@/hooks/graphql/mutations/teacher/teachings/curriculum";
import { Curriculum, GET_TEACHER_CURRICULUM } from "@/hooks/graphql/queries/teacher/useTeacherCurriculum";
import useUserInfo from "@/hooks/useUserInfo";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Book, Calendar, Messages, Send2 } from "iconsax-react";
import { Loader2 } from "lucide-react";
import moment from "moment";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  comment: z.string().min(1, "Comment is required"),
});

type FormType = z.infer<typeof FormSchema>;

interface Props extends Curriculum {
  children: React.ReactNode;
}

const GiveFeedback = ({ title, subject, created_at, description, id, comments, children }: Props) => {
  const form = useForm<FormType>({
    defaultValues: {
      comment: "",
    },
    resolver: zodResolver(FormSchema),
  });
  const user = useUserInfo();

  const [addComment, { loading }] = useMutation(TEACHER_ADD_COMMENT_TO_CURRICULUM, {
    onCompleted: (res) => {
      if (res?.teacher_addCommentToCurriculum.status !== "success") {
        toast.error(res?.teacher_addCommentToCurriculum.message);
        return;
      }
      toast.success(res?.teacher_addCommentToCurriculum.message);
      form.reset({
        comment: "",
      });
    },
    onError: (err) => toast.error(err.message),
    refetchQueries: [
      {
        query: GET_TEACHER_CURRICULUM,
        variables: {
          filters: {
            teacherId: user?.userId,
          },
        },
      },
    ],
  });

  function handleSendComment(val: FormType) {
    addComment({
      variables: {
        comment: val.comment,
        curriculumId: id,
      },
    });
  }
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <Modal
        contentProps={{
          className: "max-w-[800px] xl:w-full",
        }}
      >
        <DialogHeader>
          <DialogTitle className="mb-2 text-2xl font-bold text-black">{title || subject?.subjectName || ""}</DialogTitle>
          <div className="flex items-center gap-6 mb-6">
            <div className="flex items-center gap-1">
              <Book size={16} color="#292D32" />
              <span className="text-grey-500 text-sm font-normal">{description || ""} </span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={16} color="#292D32" />
              <span className="text-grey-500 text-sm font-normal">Uploaded on: {moment(created_at).format("YYYY-MM-DD")}</span>
            </div>
          </div>
          <hr />
        </DialogHeader>
        <div className="mt-6">
          <Card>
            {comments && comments.length > 0 ? (
              comments?.map((item, i) => (
                <CardContent className="pt-6" key={i}>
                  <div className="flex-1 mb-4 ">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex gap-2 items-center">
                        <div className="size-6 rounded-full min-w-6">
                          <Image alt="sender image" src="/images/user.png" width={24} height={24} />
                        </div>
                        <p className="text-xs font-bold text-black">{item?.user?.fullName || ""}</p>
                      </div>
                      <p className="text-xs font-medium text-grey-500">{moment(item.createdAt).format("DD-MM-YYYY")}</p>
                    </div>
                    <p className="text-sm font-medium text-grey-500">{item?.comment || ""}</p>
                  </div>
                  {/* replies */}

                  {/* <div className="mb-3">
                      <Button className="text-sm font-medium text-primary-blue-200" variant="link">
                        Replies
                      </Button>
                      <div className="">
                        <div className="flex-1 ">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex gap-2 items-center">
                              <div className="size-6 rounded-full min-w-6">
                                <Image alt="sender image" src="/images/user.png" width={24} height={24} />
                              </div>
                              <p className="text-xs font-bold text-black">Admin</p>
                            </div>
                            <p className="text-xs font-medium text-grey-500">20-04-2025</p>
                          </div>
                          <p className="text-sm font-medium text-grey-500">Ok. We&apos;ll work on that sessions?</p>
                        </div>
                      </div>
                    </div> */}

                  {/* Send Reply */}
                  {/* {item.isAdminComment && (
                    <div className="flex border-t rounded-xl py-3 px-4">
                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleSendComment)} className="flex-1">
                          <div className="flex-1 flex items-center gap-3">
                            <FormField
                              name="comment"
                              control={form.control}
                              render={({ field }) => (
                                <FormItem className="flex-1">
                                  <div className="relative border rounded-lg flex-1">
                                    <FormControl>
                                      <Input
                                        className="border-none outline-none focus:border-none focus:outline-none focus-visible:outline-none focus-visible:border-none "
                                        placeholder="Send a reply"
                                        {...field}
                                      />
                                    </FormControl>
                                  </div>
                                </FormItem>
                              )}
                            />
                            <Button
                              disabled={loading}
                              type="submit"
                              className="size-12 rounded-full p-3 flex items-center justify-center bg-primary-blue-100"
                            >
                              {true ? (
                                <Loader2 className="animate-spin" size={24} />
                              ) : (
                                <Send2 size={24} fill="#107FEF" color="#107FEF" />
                              )}
                            </Button>
                          </div>
                        </form>
                      </Form>
                      <div className=""></div>
                    </div>
                  )} */}
                </CardContent>
              ))
            ) : (
              <p className="text-center py-10">No comment found</p>
            )}
            <div className="flex w-full px-4 pb-3">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSendComment)} className="w-full gap-3 flex">
                  <div className="flex-1 flex items-center gap-3">
                    <FormField
                      name="comment"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem className="w-full">
                          <div className="relative border rounded-lg flex-1">
                            <FormControl>
                              <Input
                                className="border-none outline-none focus:border-none focus:outline-none focus-visible:outline-none focus-visible:border-none "
                                placeholder="Send a message"
                                {...field}
                              />
                            </FormControl>
                          </div>
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button type="submit" className="size-12 rounded-full  flex items-center justify-center bg-primary-blue-100">
                    {loading ? (
                      <Loader2 className="animate-spin" color="#107FEF" size={24} />
                    ) : (
                      <Send2 size={24} fill="#107FEF" color="#107FEF" />
                    )}{" "}
                  </Button>
                </form>
              </Form>
              <div className=""></div>
            </div>
          </Card>
        </div>
      </Modal>
    </Dialog>
  );
};
export default GiveFeedback;

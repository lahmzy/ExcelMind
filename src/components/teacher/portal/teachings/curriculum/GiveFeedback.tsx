import Modal from "@/components/modal/Modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Book, Calendar, Messages, Send2 } from "iconsax-react";
import Image from "next/image";

const GiveFeedback = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="flex items-center bg-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue">
          <Messages size={14.392} color="#094989" /> Give Feedback
        </Button>
      </DialogTrigger>
      <Modal
        contentProps={{
          className: "max-w-[800px] xl:w-full",
        }}
      >
        <DialogHeader>
          <DialogTitle className="mb-2 text-2xl font-bold text-black">JSS 1 Educational Curriculum</DialogTitle>
          <div className="flex items-center gap-6 mb-6">
            <div className="flex items-center gap-1">
              <Book size={16} color="#292D32" />
              <span className="text-grey-500 text-sm font-normal">Curriculum for junior secondary school 3 First Term </span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={16} color="#292D32" />
              <span className="text-grey-500 text-sm font-normal">Uploaded on: 24-02-2024</span>
            </div>
          </div>
          <hr />
        </DialogHeader>
        <div className="mt-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex-1 ">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex gap-2 items-center">
                    <div className="size-6 rounded-full min-w-6">
                      <Image alt="sender image" src="/images/user.png" width={24} height={24} />
                    </div>
                    <p className="text-xs font-bold text-black">Jacob Jones</p>
                  </div>
                  <p className="text-xs font-medium text-grey-500">20-04-2025</p>
                </div>
                <p className="text-sm font-medium text-grey-500">
                  The lesson sequence for Geometry seems a bit rushed. Can we extend it by a week to allow more practice sessions?
                </p>
              </div>
              <hr />
              {/* replies */}
              <div className="mb-3">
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
              </div>
              {/* Send Message */}

              <div className="flex">
                <div className="flex-1 flex items-center gap-3">
                  <div className="relative border rounded-lg flex-1">
                    <Input
                      className="border-none outline-none focus:border-none focus:outline-none focus-visible:outline-none focus-visible:border-none "
                      placeholder="Send a reply"
                    />
                  </div>
                  <Button className="size-12 rounded-full p-3 flex items-center justify-center bg-primary-blue-100">
                    <Send2 size={24} fill="#107FEF" color="#107FEF" />
                  </Button>
                </div>
                <div className=""></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Modal>
    </Dialog>
  );
};
export default GiveFeedback;

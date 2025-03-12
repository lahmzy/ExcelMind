import FormButton from "@/components/form/FormButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { DialogTitle } from "@radix-ui/react-dialog";
import { GoogleDrive, Link, Youtube } from "iconsax-react";
import { FormEvent, useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { toast } from "sonner";
import { FormType } from "../../../shared/CreateAnnouncement";

const UploadLink = ({ type }: { type: "drive" | "youtube" | "link" }) => {
  const [open, setOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    link: "",
  });

  const form = useFormContext<FormType>();

  useEffect(() => {
    if (errorMsg) {
      if (formData.title && formData.link) {
        setErrorMsg("");
      }
    }
  }, [formData]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!formData.link || !formData.title) {
      setErrorMsg("All fields are required");
      return;
    }
    const attachments = [...form.getValues("attachmentUrls")];
    attachments.push({
      name: formData.title,
      link: formData.link,
      size: 0,
      type: "link",
    });
    form.setValue("attachmentUrls", attachments);
    setFormData({ link: "", title: "" });
    toast.success("Link added successfully");
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="size-12 rounded-full bg-[#FBFDFE] border-[0.5px] border-grey-300 flex justify-center items-center ">
        {type === "drive" ? (
          <GoogleDrive size={24} color="#094989" />
        ) : type === "youtube" ? (
          <Youtube size={24} color="#094989" />
        ) : (
          <Link size={24} color="#094989" />
        )}
      </DialogTrigger>
      <DialogOverlay style={{ zIndex: 1000 }}>
        <DialogContent className="max-w-[763px] rounded-lg lg:w-full" style={{ zIndex: 1500 }}>
          <DialogHeader className="px-8 py-4">
            <DialogTitle className="font-bold text-lg text-grey-500 tracking-[0%] flex items-center gap-1">
              Links
              <DialogDescription className="font-normal text-grey-500 tracking-[0%]">
                ( You can upload any link, such as Google Drive, YouTube, or other external sources)
              </DialogDescription>
            </DialogTitle>
          </DialogHeader>
          <Separator />
          <form className="px-8 py-6">
            {errorMsg && (
              <div className="bg-accent-orange-100 p-1 mb-4">
                <p className="text-error-red">{errorMsg}</p>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex flex-col gap-2">
                <Label className="font-medium text-base tracking-[0%] text-grey-500">Link Title</Label>
                <Input
                  className="h-auto lg:p-4 rounded-[5px] border border-grey-200 bg-white text-base font-medium text-black"
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Introductory..."
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label className="font-medium text-base tracking-[0%] text-grey-500">Link URL</Label>
                <Input
                  className="h-auto lg:p-4 rounded-[5px] border border-grey-200 bg-white text-base font-medium text-black"
                  type="url"
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  placeholder="https://mylink.com"
                />
              </div>
            </div>
            <DialogFooter>
              <FormButton
                type="button"
                onClick={submit}
                className="rounded-[5px] flex gap-2 justify-center items-center bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[10px] px-[18px] w-fit"
              >
                upload
              </FormButton>
            </DialogFooter>
          </form>
        </DialogContent>
      </DialogOverlay>
    </Dialog>
  );
};

export default UploadLink;

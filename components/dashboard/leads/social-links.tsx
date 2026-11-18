import { Link } from "lucide-react";
import { LeadFormInput } from "./add-leads";
import { PrimaryButton } from "@/components/primary-button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { Input } from "@/components/ui/input";

interface SocialLinksProps {
  formData: LeadFormInput
  errors: { name?: string; email?: string }
  handleChange: (field: keyof LeadFormInput, value: any) => void
}

const IconRender = ({ name }: { name: string }) => {
  return <div className="w-5 h-5">
    {name === 'facebook' && <img src="/assets/icons/facebook.svg" alt="facebook" className="w-5 h-5" />}
    {name === 'instagram' && <img src="/assets/icons/instagram.svg" alt="instagram" className="w-5 h-5" />}
    {name === 'linkedin' && <img src="/assets/icons/linkedin.svg" alt="linkedin" className="w-5 h-5" />}
    {name === 'twitter' && <img src="/assets/icons/x.svg" alt="twitter" className="w-5 h-5" />}
  </div>
}

export const SocialLinks = ({ formData, errors, handleChange }: SocialLinksProps) => {
  const [socialLinksData, setSocialLinksData] = useState<{
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  }>({
    facebook: formData.facebook || '',
    instagram: formData.instagram || '',
    linkedin: formData.linkden || '',
    twitter: formData.twitter || '',
  });
  const [open, setOpen] = useState(false);



  const handleSocialLinksSync = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSocialLinksData({
      facebook: '',
      instagram: '',
      linkedin: '',
      twitter: '',
    });
    const formData = new FormData(e.currentTarget);
    const socialLinks = formData.get("socialLinks") as string;

    try {
      e.stopPropagation();
      const parsedData: { title: string; link: string }[] = JSON.parse(socialLinks);

      const updatedLinks = { ...socialLinksData };

      parsedData.forEach(({ title, link }) => {
        const platform = title.toLowerCase().trim();

        if (["facebook", "fb"].includes(platform)) {
          updatedLinks.facebook = link;
          handleChange('facebook', link);
        } else if (["instagram", "insta", "ig"].includes(platform)) {
          updatedLinks.instagram = link;
          handleChange('instagram', link);
        } else if (["linkedin", "linked in"].includes(platform)) {
          updatedLinks.linkedin = link;
          handleChange('linkden', link);
        } else if (["twitter", "x", "xcom"].includes(platform)) {
          updatedLinks.twitter = link;
          handleChange('twitter', link);
        }
      });

      setSocialLinksData(updatedLinks);
      setOpen(false);
    } catch {
      console.error("Invalid JSON format");
    }
  };



  return (
    <div className='px-2 py-4 shadow rounded-lg border border-neutral-300 space-y-4'>
      <div className='flex items-center justify-between gap-2 border-b border-neutral-300 pb-2'>
        <div className='flex items-center gap-2'>
          <Link className='size-4' />
          <h2 className='text-[10px] font-semibold'>Social Links</h2>
        </div>


        <Dialog onOpenChange={setOpen} open={open}>
          <DialogTrigger render={<PrimaryButton className="h-10 min-h-10 rounded-md" childBtnStyleClass="rounded-md">
            Sync Social Link
          </PrimaryButton>} />

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Sync Social Link</DialogTitle>
            </DialogHeader>
            <div>
              <form onSubmit={handleSocialLinksSync}>
                <textarea
                  name="socialLinks"
                  rows={6}
                  // value={formData.notes}
                  // onChange={(e) => handleChange('notes', e.target.value)}
                  required
                  placeholder="Data formate : [{title: string, link: string}]"
                  className="w-full px-2 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-primary transition-colors resize-none"
                />

                <div className="flex items-center justify-end gap-2 mt-2">
                  <PrimaryButton type="submit" className="h-10 min-h-10 rounded-md" childBtnStyleClass="rounded-md">
                    Sync
                  </PrimaryButton>
                </div>
              </form>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-2">
        {Object.entries(socialLinksData).map(([key, value]) => (
          <div key={key} className="flex items-center gap-2">
            <IconRender name={key} />
            {key}
            <Input type="text" value={value} onChange={(e) => handleChange(key as keyof LeadFormInput, e.target.value)} />
          </div>
        ))}
      </div>
    </div>
  )
}


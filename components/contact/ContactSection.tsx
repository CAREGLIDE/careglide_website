import MessageCard from "@/components/contact/MessageCard";
import OfficeCard from "@/components/contact/OfficeCard";
import UpdatesCard from "@/components/contact/UpdatesCard";

/** Everything under the hero: office details beside the message form, then the updates band. */
export default function ContactSection() {
  return (
    <section className="mx-auto flex w-full max-w-1440 flex-col gap-14 px-16 pt-16 pb-32">
      <div className="flex w-full flex-col gap-14 lg:flex-row lg:items-start">
        <OfficeCard />
        <MessageCard />
      </div>
      <UpdatesCard />
    </section>
  );
}

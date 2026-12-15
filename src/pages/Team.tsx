import { useQuery } from "@tanstack/react-query";
import { UserRound } from "lucide-react";
import { Seo } from "@/components/layout/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { DraftBadge } from "@/components/site/Placeholder";
import { Reveal } from "@/components/site/Reveal";
import { Skeleton } from "@/components/ui/skeleton";
import { boardPhotoUrl, listBoardMembers, type BoardMember } from "@/lib/board";
import { isSupabaseConfigured } from "@/lib/supabase";
import { site } from "@/content/site";

const MemberCard = ({ member }: { member: Pick<BoardMember, "name" | "role" | "bio" | "photo_path"> }) => {
  const photo = boardPhotoUrl(member.photo_path);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-card">
      <div className="aspect-[4/5] bg-gradient-to-br from-accent to-secondary">
        {photo ? (
          <img src={photo} alt={`Portrait of ${member.name}`} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-primary/60">
            <UserRound className="h-20 w-20" aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold">{member.name}</h3>
        {member.role && <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-primary">{member.role}</p>}
        {member.bio && <p className="mt-3 whitespace-pre-line text-muted-foreground">{member.bio}</p>}
      </div>
    </article>
  );
};

const placeholderMembers = [1, 2, 3].map((n) => ({
  name: `Board member ${n}`,
  role: "Role to be confirmed",
  bio: "A short bio of two or three sentences will go here once the board member has approved it.",
  photo_path: null,
}));

const Team = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["board-members"],
    queryFn: listBoardMembers,
    enabled: isSupabaseConfigured,
  });

  return (
    <>
      <Seo title="Board and team" description={`The people who guide ${site.name}.`} />
      <PageHeader eyebrow="About us" title="Board and team" intro="The volunteers and trustees who guide our work and answer for it." />
      <section className="py-16 md:py-24">
        <div className="container">
          {!isSupabaseConfigured && (
            <p className="mb-8">
              <DraftBadge>Sample profiles: real names, photos and bios are added from the admin area</DraftBadge>
            </p>
          )}
          {isLoading && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading board members">
              {[1, 2, 3].map((n) => (
                <Skeleton key={n} className="aspect-[4/6] rounded-2xl" />
              ))}
            </div>
          )}
          {isError && <p className="rounded-xl bg-secondary p-6 text-muted-foreground">We could not load the board right now. Please try again later.</p>}
          {isSupabaseConfigured && data && data.length === 0 && (
            <p className="rounded-xl bg-secondary p-6 text-muted-foreground">Board profiles will appear here soon.</p>
          )}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(isSupabaseConfigured ? data ?? [] : placeholderMembers).map((m, i) => (
              <Reveal key={"id" in m ? (m as BoardMember).id : m.name} delay={i * 0.05}>
                <MemberCard member={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Team;

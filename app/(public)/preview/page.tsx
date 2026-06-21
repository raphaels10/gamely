// preview page for newly created UI components
import SideNav from "@/components/SideNav"

const previewUser = {
  name: "Alex Rivera",
  avatarUrl: undefined,
}

export default function PreviewPage() {
  return (
    <div>
      <section>
        {/* <h3 className="text-sm font-semibold text-body uppercase tracking-widest mb-6">
          SideNav
        </h3> */}
        <div className="flex gap-1 items-start ml-3 mt-2">
          <SideNav user={previewUser} />
        </div>
      </section>
    </div>
  )
}

import { useAuth } from "../context/Authcontext";
import Sidebar from "../components/Sidebar";

const Profile = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen flex bg-[#f6f7f3] pt-16 md:pt-0">
            <Sidebar />

            <main className="min-w-0 flex-1 px-5 py-7 sm:px-7 md:px-10 md:py-9">
                <div className="mx-auto max-w-3xl">

                    <h1 className="text-2xl font-semibold text-[#24352C]">
                        My Profile
                    </h1>

                    <p className="text-sm text-[#64736A] mt-2 mb-8">
                        Your account information.
                    </p>

                    <div className="surface profile-card relative overflow-hidden p-6 md:p-8">
                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#245340] via-[#7fa58a] to-[#d4e3d5]" />
                        <div className="flex items-center gap-4 border-b border-[#e2e9e2] bg-[#f7faf6] -mx-6 -mt-6 px-6 pb-5 pt-8 md:-mx-8 md:-mt-8 md:px-8">
                            <div className="profile-avatar flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-2xl font-semibold ring-4 ring-white">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                                <h2 className="truncate text-lg font-semibold text-[#172b22]">{user?.name}</h2>
                                <p className="mt-0.5 truncate text-sm text-[#4f6056]">{user?.email}</p>
                                <span className="mt-2 inline-flex rounded-full border border-[#cfe0d1] bg-[#e8f0e9] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#245340]">{user?.role}</span>
                            </div>
                        </div>

                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            <div className="profile-detail rounded-lg border border-[#e1e9e1] bg-white px-4 py-3">
                                <p className="text-xs font-semibold uppercase tracking-wide text-[#4f6056]">Full Name</p>
                                <p className="mt-1.5 break-words font-semibold text-[#172b22]">{user?.name}</p>
                            </div>
                            <div className="profile-detail rounded-lg border border-[#e1e9e1] bg-white px-4 py-3">
                                <p className="text-xs font-semibold uppercase tracking-wide text-[#4f6056]">Email Address</p>
                                <p className="mt-1.5 break-words font-semibold text-[#172b22]">{user?.email}</p>
                            </div>
                            <div className="profile-detail rounded-lg border border-[#e1e9e1] bg-white px-4 py-3">
                                <p className="text-xs font-semibold uppercase tracking-wide text-[#4f6056]">Account Role</p>
                                <p className="mt-1.5 font-semibold capitalize text-[#172b22]">{user?.role}</p>
                            </div>
                            <div className="profile-detail rounded-lg border border-[#e1e9e1] bg-white px-4 py-3">
                                <p className="text-xs font-semibold uppercase tracking-wide text-[#4f6056]">Account Created</p>
                                <p className="mt-1.5 font-semibold text-[#172b22]">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Not available"}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Profile;

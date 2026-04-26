import Footer from "@/shared/components/ui/Footer/Footer";
import MainNav from "@/shared/components/ui/Menu/MainNav";

export default function PublicLayout({children}: {children: React.ReactNode}){


    return (
        <main>
            <MainNav />
            <section>{children}</section>
            <Footer />
        </main>
    )
}  

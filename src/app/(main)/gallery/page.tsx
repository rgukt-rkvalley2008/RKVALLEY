import React from "react";
import CampusGallery from "@/components/Gallery/CampusGallery";
import Breadcrumb from "@/components/Common/Breadcrumb";

export const metadata = {
  title: "Campus Gallery | RGUKT RK Valley",
  description: "Visual tour of RGUKT RK Valley's 330-acre academic facilities, laboratories, and sports grounds.",
};

export default function GalleryPage() {
  return (
    <main className="page-main">
      <Breadcrumb title="Campus Gallery" category="Campus Life" />
      <CampusGallery hideViewMore={true} />
    </main>
  );
}

import React from "react";
import { notFound } from "next/navigation";
import { RGUKT_DATA } from "@/data/rguktData";
import DepartmentDetailView from "@/components/Departments/DepartmentDetailView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateStaticParams() {
  return RGUKT_DATA.departments.map((d) => ({
    id: d.id
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const targetId = id.toLowerCase();
  const dept = RGUKT_DATA.departments.find(
    (d) => d.id.toLowerCase() === targetId || (targetId === "civil" && d.id === "ce")
  );
  if (!dept) {
    return { title: "Department Not Found | RGUKT RK Valley" };
  }
  return {
    title: `Department of ${dept.name} (${dept.code}) | RGUKT RK Valley`,
    description: dept.overview
  };
}

import { getDepartmentFaculty } from "@/data/facultyData";

export default async function DepartmentDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const targetId = id.toLowerCase();
  const dept = RGUKT_DATA.departments.find(
    (d) => d.id.toLowerCase() === targetId || (targetId === "civil" && d.id === "ce")
  );

  if (!dept) {
    notFound();
  }

  const facultyList = getDepartmentFaculty(dept);

  return (
    <div className="page-view-container">
      <DepartmentDetailView dept={dept} activeSection="faculty" initialFacultyList={facultyList} />
    </div>
  );
}

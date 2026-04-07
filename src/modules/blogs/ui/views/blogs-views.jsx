"use client";

import { AddButton } from "@/app/components/Common/add-button";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { BlogTable } from "../components/blog-table";

export const BlogViews = () => {
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <Breadcrumb
                    firstValue="Blog Section"
                    mainValue="Home / Vendor Dashboard / Blogs"
                />

                <AddButton route="/admin/blogs/addblog" text="Add New Blog" />
            </div>

            <BlogTable />
        </div>
    );
};

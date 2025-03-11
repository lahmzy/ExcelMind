"use client";

import { IAnnouncementItem, useAnnouncements } from "@/hooks/graphql/queries/student/useAnnouncements";

import moment from "moment";
import React from "react";
import Group from "./Group";

const AllNotifications = () => {
  const { data, isLoading } = useAnnouncements();

  const groupByDate = (items: IAnnouncementItem[]) => {
    const groups = items.reduce((groups: { [key: string]: IAnnouncementItem[] }, item) => {
      const date = item.created_at;
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(item);
      return groups;
    }, {});

    return Object.keys(groups).map((date) => ({
      date,
      items: groups[date],
    }));
  };
  const groupByDateCategory = (items: IAnnouncementItem[]) => {
    const today = moment().startOf("day");
    const yesterday = moment().subtract(1, "days").startOf("day");
    const lastWeek = moment().subtract(7, "days").startOf("day");

    const groups = {
      today: [] as IAnnouncementItem[],
      yesterday: [] as IAnnouncementItem[],
      lastWeek: [] as IAnnouncementItem[],
      others: [] as IAnnouncementItem[],
    };

    items.forEach((item) => {
      const itemDate = moment(item.created_at);
      if (itemDate.isSame(today, "d")) {
        groups.today.push(item);
      } else if (itemDate.isSame(yesterday, "d")) {
        groups.yesterday.push(item);
      } else if (itemDate.isAfter(lastWeek)) {
        groups.lastWeek.push(item);
      } else {
        groups.others.push(item);
      }
    });

    return (Object.keys(groups) as Array<keyof typeof groups>).map((category) => ({
      category,
      items: groups[category],
    }));
  };

  const groupedData = data ? groupByDateCategory(data) : [];
  const rowsWithDataOnly = groupedData?.filter((item) => item.items.length > 0);
  return (
    <div className="p-4 space-y-6">
      {rowsWithDataOnly.map((item) => (
        <Group {...item} key={item.category} />
      ))}
    </div>
  );
};

export default AllNotifications;

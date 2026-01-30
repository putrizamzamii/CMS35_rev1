"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface UserProfile {
  firstName: string;
  lastName: string;
  photo: string;
}

interface ProfileContextType {
  user: UserProfile;
  updateUser: (newData: Partial<UserProfile>) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile>({
    firstName: "Tiara kasih keiko",
    lastName: "Sulistya",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
  });

  // Ambil data dari memori browser saat halaman pertama kali dibuka
  useEffect(() => {
    const saved = localStorage.getItem("user_profile_data");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const updateUser = (newData: Partial<UserProfile>) => {
    setUser((prev) => {
      const updated = { ...prev, ...newData };
      localStorage.setItem("user_profile_data", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <ProfileContext.Provider value={{ user, updateUser }}>
      {children}
    </ProfileContext.Provider>
  );
}

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) throw new Error("useProfile must be used within ProfileProvider");
  return context;
};
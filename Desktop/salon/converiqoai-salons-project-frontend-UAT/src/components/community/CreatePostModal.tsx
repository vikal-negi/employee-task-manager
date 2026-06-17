"use client";

import React, { useState, useRef } from "react";
import { X, Image as ImageIcon, XCircle, Hash } from "lucide-react";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { getGlassCard, getMutedText, getCardTitle, getGlamourColors, GLAMOUR_COLORS } from "@/utils/glamourTheme";
import { Modal } from "@/components/ui/modal";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (post: {
    caption: string;
    image: string | null;
    tags: string[];
  }) => void;
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [caption, setCaption] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const glassCardStyle = getGlassCard(theme, "soft");

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().startsWith("#") 
        ? tagInput.trim() 
        : `#${tagInput.trim()}`;
      if (!tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = () => {
    if (caption.trim() || imagePreview) {
      onSubmit?.({
        caption: caption.trim(),
        image: imagePreview,
        tags,
      });
      // Reset form
      setCaption("");
      setImagePreview(null);
      setTags([]);
      setTagInput("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-2xl">
      <div className="p-6" style={glassCardStyle}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 style={getCardTitle(theme)} className="text-xl font-semibold">
            Create Post
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-opacity-10 transition-colors"
            style={{ color: colors.textMuted }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Image Preview */}
        {imagePreview && (
          <div className="relative mb-4 rounded-xl overflow-hidden">
            <div className="relative w-full aspect-square">
              <Image
                src={imagePreview}
                alt="Post preview"
                fill
                className="object-cover"
              />
            </div>
            <button
              onClick={handleRemoveImage}
              className="absolute top-2 right-2 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
            >
              <XCircle size={20} className="text-white" />
            </button>
          </div>
        )}

        {/* Image Upload Button */}
        {!imagePreview && (
          <div className="mb-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-12 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-3 transition-colors hover:bg-opacity-10"
              style={{
                borderColor: colors.border,
                color: colors.textMuted,
              }}
            >
              <ImageIcon size={48} style={{ color: GLAMOUR_COLORS.gold }} />
              <span className="font-medium">Upload Photo</span>
              <span className="text-sm">Click to select an image</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
            />
          </div>
        )}

        {/* Caption Input */}
        <div className="mb-4">
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption..."
            rows={4}
            className="w-full px-4 py-3 rounded-xl border resize-none focus:outline-none focus:ring-2 focus:ring-opacity-50"
            style={{
              background: colors.card,
              borderColor: colors.border,
              color: colors.text,
            }}
          />
        </div>

        {/* Tags Input */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Hash size={18} style={{ color: colors.textMuted }} />
            <span style={getMutedText(theme)} className="text-sm font-medium">
              Tags
            </span>
          </div>
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
            placeholder="Add tags (press Enter)"
            className="w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-50"
            style={{
              background: colors.card,
              borderColor: colors.border,
              color: colors.text,
            }}
          />
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium"
                  style={{
                    background: theme === "dark" 
                      ? "rgba(212,175,55,0.15)" 
                      : "rgba(212,175,55,0.2)",
                    color: GLAMOUR_COLORS.gold,
                  }}
                >
                  {tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:opacity-70"
                  >
                    <XCircle size={14} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 rounded-xl font-medium transition-colors"
            style={{
              background: colors.panel,
              color: colors.text,
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!caption.trim() && !imagePreview}
            className="flex-1 px-6 py-3 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: GLAMOUR_COLORS.gold,
              color: "#000",
            }}
          >
            Post
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default CreatePostModal;


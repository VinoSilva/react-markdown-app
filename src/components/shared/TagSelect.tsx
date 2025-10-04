import Modal from "./Modal";
import { useBoolean } from "@hooks/useToggle";
import Tag from "./Tag";

import { AiFillCloseCircle } from "react-icons/ai";
import { useState } from "react";

interface TagSelectProps {
  tags: string[];
  onSelectTag: (tag: string) => void;
  onRemoveTag: (tag: string) => void;
  id: string;
  tagsOption: { value: string; label: string }[];
  disabled: boolean;
}

const TagSelect = ({
  onRemoveTag,
  onSelectTag,
  tags,
  id,
  tagsOption,
  disabled,
}: TagSelectProps) => {
  const { toggle, value: visible } = useBoolean();

  const [inputRef, setInputRef] = useState<HTMLInputElement>();
  const [value, setValue] = useState<string>("");

  return (
    <>
      <div
        onClick={() => {
          if (inputRef) {
            inputRef.focus();
          }
        }}
        id={id}
        className={`p-2 border-[1px] border-slate-300 flex flex-wrap gap-2 rounded-lg ${
          disabled ? " bg-gray-100 " : "  "
        }`}
      >
        {tags.map((val) => (
          <Tag key={`${id}-${val}`}>
            <div className="flex gap-2">
              {val}
              <AiFillCloseCircle
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveTag(val);
                }}
                className="cursor-pointer size-5"
              />
            </div>
          </Tag>
        ))}
        <input
          ref={(ref) => {
            if (ref) {
              setInputRef(ref);
            }
          }}
          type="text"
          className="outline-none ring-0"
          onKeyDown={(e) => {
            if (e.key !== "Enter" || !value.trim()) {
              return;
            }

            const alreadyExist = !!tags.find(
              (el) => el === value.toLowerCase().trim()
            );

            if (!alreadyExist) {
              onSelectTag(value);
            }

            setValue("");
          }}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
          }}
        />
        <div className="invisible">
          <Tag>Hello</Tag>
        </div>
      </div>
      {visible ? (
        <Modal
          onClose={() => {
            toggle();
          }}
          id={id}
        >
          {tagsOption.map(({ label, value }) => {
            return (
              <button
                onClick={() => {
                  onSelectTag(value);
                }}
              >
                {label}
              </button>
            );
          })}
        </Modal>
      ) : (
        <></>
      )}
    </>
  );
};

export default TagSelect;

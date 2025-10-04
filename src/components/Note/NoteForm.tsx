// Import libraries
import { Formik, Form, Field, type FieldProps } from "formik";
import * as Yup from "yup";
import Markdown from "react-markdown";
import { useMemo } from "react";

// Import components
import Button from "@components/shared/Button";
import TagSelect from "@components/shared/TagSelect";

export type NoteFormValues = {
  title: string;
  content: string;
  tags: string[];
};

const defaultFormValues: NoteFormValues = {
  content: "",
  title: "",
  tags: [],
};

interface NoteFormProps {
  onSubmit: (values: NoteFormValues) => void;
  initialValues?: NoteFormValues;
  isRenderMarkdown?: boolean;
  disabled?: boolean;
  loading?: boolean;
}

const validationSchema = Yup.object({
  title: Yup.string()
    .min(1, "Minimum one character needed")
    .required("Title is required"),
  content: Yup.string()
    .min(1, "Minimum one character needed")
    .required("Content is required"),
});

const NoteForm = ({
  onSubmit,
  initialValues,
  isRenderMarkdown,
  disabled = false,
  loading = false,
}: NoteFormProps) => {
  const isInputDisabled = useMemo(() => {
    return loading || disabled;
  }, [loading, disabled]);

  return (
    <Formik
      initialValues={initialValues || defaultFormValues}
      onSubmit={onSubmit}
      validationSchema={validationSchema}
    >
      {({ values, handleSubmit, setFieldValue }) => {
        return (
          <div className="flex gap-4 h-full">
            <Form className="flex flex-col gap-2 w-full h-full">
              <div className="flex justify-end">
                <Button
                  disabled={isInputDisabled}
                  onClick={() => {
                    handleSubmit();
                  }}
                  loading={loading}
                  className="w-24"
                >
                  Save
                </Button>
              </div>
              <Field name="tags">
                {({ field, meta }: FieldProps) => (
                  <div className="p-2">
                    <label className="font-semibold font-montserrat text-2xl">
                      Tags
                    </label>
                    <div className="w-1/2">
                      <TagSelect
                        id="note-form-tags"
                        tags={field.value}
                        onRemoveTag={(tag) => {
                          setFieldValue(
                            "tags",
                            field.value.filter((el: string) => el !== tag)
                          );
                        }}
                        onSelectTag={(val) => {
                          setFieldValue("tags", [...field.value, val]);
                        }}
                        tagsOption={[]}
                        disabled={isInputDisabled}
                      />
                    </div>
                    <div
                      className={`${
                        meta.touched && meta.error ? "visible" : "invisible"
                      } text-red-500 text-sm min-h-6`}
                    >
                      {meta.error}
                    </div>
                  </div>
                )}
              </Field>
              <Field name="title">
                {({ field, meta }: FieldProps) => (
                  <div className="p-2">
                    <label className="font-semibold font-montserrat text-2xl">
                      Title
                    </label>
                    <input
                      {...field}
                      className=" w-full outline-0 ring-0 disabled:bg-gray-100 p-2 pl-0"
                      placeholder="Title"
                      disabled={isInputDisabled}
                    />
                    <div
                      className={`${
                        meta.touched && meta.error ? "visible" : "invisible"
                      } text-red-500 text-sm min-h-6`}
                    >
                      {meta.error}
                    </div>
                  </div>
                )}
              </Field>
              <div className="flex gap-2 h-full">
                <Field name="content">
                  {({ field }: FieldProps) => (
                    <div className="w-full border-r-[1px] border-slate-300">
                      <div className="p-2">
                        <label className="font-semibold font-montserrat text-2xl">
                          Content
                        </label>
                      </div>
                      <textarea
                        className="w-full h-full p-2 ring-0 outline-0 disabled:bg-gray-100"
                        placeholder="Content"
                        rows={20}
                        {...field}
                        disabled={isInputDisabled}
                      />
                    </div>
                  )}
                </Field>
                {isRenderMarkdown ? (
                  <div className="w-full unreset">
                    <Markdown>{values.content}</Markdown>
                  </div>
                ) : (
                  <></>
                )}
              </div>
            </Form>
          </div>
        );
      }}
    </Formik>
  );
};

export default NoteForm;

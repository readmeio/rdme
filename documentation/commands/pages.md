`rdme pages`
============

Upload or export pages in any section of your ReadMe project.

* [`rdme pages export FOLDER`](#rdme-pages-export-folder)
* [`rdme pages upload PATH`](#rdme-pages-upload-path)

## `rdme pages export FOLDER`

Export pages from any section of your ReadMe project to local Markdown files.

```
USAGE
  $ rdme pages export FOLDER --key <value> --section <value> [--branch <value>] [--docs-only]

ARGUMENTS
  FOLDER  Directory to write exported Markdown into.

FLAGS
  --key=<value>      (required) ReadMe project API key
  --branch=<value>   [default: stable] ReadMe project version
  --docs-only        Skip pages with an empty body unless the page type is `link`.
  --section=<value>  (required) ReadMe project section

DESCRIPTION
  Export pages from any section of your ReadMe project to local Markdown files.

  Downloads pages in the section named by `--section` from your ReadMe project API for the given branch and writes them
  to a directory to be later uploaded with `rdme pages upload`.

EXAMPLES
  Export the pages in the `tutorials` section from the stable branch into `./tutorials`:

    $ rdme pages export ./tutorials --section=tutorials

  Export the pages in a section from a specific project version:

    $ rdme pages export ./tutorials --section=tutorials --branch=1.0

  Export a specific version, omitting empty pages:

    $ rdme pages export ./tutorials --section=tutorials --branch=1.0 --docs-only

FLAG DESCRIPTIONS
  --key=<value>  ReadMe project API key

    An API key for your ReadMe project. Note that API authentication is required despite being omitted from the example
    usage. See our docs for more information: https://github.com/readmeio/rdme/tree/v10#authentication

  --branch=<value>  ReadMe project version

    Defaults to `stable` (i.e., your main project version).

  --section=<value>  ReadMe project section

    The directory name of the section in your ReadMe project to work with (e.g., `guides`, `reference`, or the directory
    of a section you have added to your project like `tutorials`).
```

## `rdme pages upload PATH`

Upload Markdown files to any section of your ReadMe project.

```
USAGE
  $ rdme pages upload PATH --key <value> --section <value> [--branch <value>] [--dry-run]

ARGUMENTS
  PATH  Path to a local Markdown file or folder of Markdown files.

FLAGS
  --key=<value>      (required) ReadMe project API key
  --section=<value>  (required) ReadMe project section
  --branch=<value>   [default: stable] ReadMe project version
  --dry-run          Runs the command without creating nor updating any pages in ReadMe. Useful for debugging.

DESCRIPTION
  Upload Markdown files to any section of your ReadMe project.

  Uploads to the section named by `--section`, which can be `guides`, `reference`, or any other section you have added
  to your project. The path can either be a directory or a single Markdown file.

  The Markdown files will require YAML frontmatter with certain ReadMe documentation attributes. Check out our docs for
  more info on setting up your frontmatter: https://docs.readme.com/main/docs/rdme#markdown-file-setup

EXAMPLES
  The path input can be a directory. This will also upload any Markdown files that are located in subdirectories:

    $ rdme pages upload documentation/ --section=tutorials --branch={project-branch}

  The path input can also be individual Markdown files:

    $ rdme pages upload documentation/about.md --section=tutorials --branch={project-branch}

  You can omit the `--branch` flag to default to the `stable` branch of your project:

    $ rdme pages upload [path] --section=tutorials

  This command also has a dry run mode, which can be useful for initial setup and debugging. You can read more about
  dry run mode in our docs: https://docs.readme.com/main/docs/rdme#dry-run-mode

    $ rdme pages upload [path] --section=tutorials --dry-run

FLAG DESCRIPTIONS
  --key=<value>  ReadMe project API key

    An API key for your ReadMe project. Note that API authentication is required despite being omitted from the example
    usage. See our docs for more information: https://github.com/readmeio/rdme/tree/v10#authentication

  --section=<value>  ReadMe project section

    The directory name of the section in your ReadMe project to work with (e.g., `guides`, `reference`, or the directory
    of a section you have added to your project like `tutorials`).

  --branch=<value>  ReadMe project version

    Defaults to `stable` (i.e., your main project version).
```

from pamaskoProj.validators import fail


def fail_duplicate(error, messages):
    diagnostics = getattr(error.__cause__, "diag", None)
    constraint = getattr(diagnostics, "constraint_name", None)
    if constraint not in messages:
        raise error
    fail(messages[constraint])
